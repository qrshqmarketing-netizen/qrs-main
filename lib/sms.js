// Text messages through Twilio (owner, December 16 2026: phase 1 of the follow-up plan). Server-side only; tables in scripts/supabase-sms.sql.
// Twilio's REST API takes form fields with basic auth, so no package is needed. Settings, only in Vercel / .env.local, never in code:
//   TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN          the account (Twilio Console → Account info)
//   TWILIO_MESSAGING_SERVICE_SID (MG…) or TWILIO_FROM_NUMBER (+1…)   where texts are sent from (the messaging service registered for A2P 10DLC)
//   SMS_SENDING=on                                   the switch that lets texts go to real people; anything else is a dry run (nothing sent,
//                                                    the run reports what it would send). Leave it off until the 10DLC campaign is approved.
// Rules kept here so every sender follows them:
//   - only leads with consent on file (leads.contact_consent: the form's consent wording was shown, or the team recorded it) get automated texts
//   - never a number on phone_suppressions (STOP), never outside texting hours (weekdays 9 AM to 8 PM Pacific)
//   - every automated text names the company and ends with "Reply STOP to opt out"
import { createHmac, timingSafeEqual } from 'node:crypto';
import { BUSINESS, PHONE, SITE_URL } from '@/data/site';
import { dbRequest } from '@/lib/supabase';

const env = (name) => (process.env[name] || '').trim();

export const twilioReady = () => Boolean(env('TWILIO_ACCOUNT_SID') && env('TWILIO_AUTH_TOKEN') && (env('TWILIO_MESSAGING_SERVICE_SID') || env('TWILIO_FROM_NUMBER')));
// Real sending is a separate switch, so the whole thing can be set up and tested before the carriers approve the texting registration
export const sendingOn = () => twilioReady() && /^(on|true|1|live)$/i.test(env('SMS_SENDING'));

// ---------- phone numbers
// A US number in E.164 (+13105551234), or '' when it isn't one
export function toE164(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10 && /^[2-9]/.test(digits)) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1') && /^[2-9]/.test(digits[1])) return `+${digits}`;
  return '';
}
export const last10 = (phone) => String(phone || '').replace(/\D/g, '').slice(-10);
export const prettyPhone = (e164) => {
  const d = last10(e164);
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : String(e164 || '');
};

// ---------- texting hours: weekdays 9 AM to 8 PM Pacific (the federal rule is 8 AM to 9 PM the recipient's time; this stays inside it)
export const TEXTING_HOURS = { days: [1, 2, 3, 4, 5], from: 9, to: 20, label: 'weekdays 9 AM to 8 PM Pacific' };
function pacific(date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday), hour: Number(parts.hour) };
}
export function inTextingHours(date = new Date()) {
  const { day, hour } = pacific(date);
  return TEXTING_HOURS.days.includes(day) && hour >= TEXTING_HOURS.from && hour < TEXTING_HOURS.to;
}

// ---------- consent: what the forms send (data/consent.js) and what the team can record
export const hasConsent = (lead) => Boolean(String(lead?.contact_consent || '').trim());

// ---------- a campaign's text steps, as saved (campaigns.sms_steps)
export const MAX_SMS_STEPS = 5;
export function cleanSmsSteps(input) {
  return (Array.isArray(input) ? input : [])
    .slice(0, MAX_SMS_STEPS)
    .map((s) => ({ delay_days: Math.max(0, Math.min(90, Math.round(Number(s.delay_days) || 0))), body: String(s.body || '').trim().slice(0, 480) }))
    .filter((s) => s.body);
}

// ---------- the words a person can text back (the carriers' standard set; Twilio also answers them itself on long codes)
const STOP_WORDS = ['stop', 'stopall', 'unsubscribe', 'cancel', 'end', 'quit', 'optout', 'opt out', 'revoke', 'stop all'];
const START_WORDS = ['start', 'unstop', 'yes'];
const HELP_WORDS = ['help', 'info'];
export function keywordOf(body) {
  const word = String(body || '').trim().toLowerCase().replace(/[.!]+$/, '');
  if (STOP_WORDS.includes(word)) return 'stop';
  if (START_WORDS.includes(word)) return 'start';
  if (HELP_WORDS.includes(word)) return 'help';
  return '';
}

// ---------- a series text: {first_name}, {phone} (our number) filled in, the company named, the opt-out line at the end
const firstName = (name) => {
  const first = String(name || '').trim().split(/\s+/)[0] || '';
  return /^[A-Za-zÀ-ÿ'’-]{2,20}$/.test(first) ? first[0].toUpperCase() + first.slice(1).toLowerCase() : '';
};
export function renderSms(body, lead = {}) {
  const name = firstName(lead.name);
  let text = String(body || '')
    .replace(/\{first_name\}/g, name || 'there')
    .replace(/\{phone\}/g, PHONE)
    .replace(/\{site\}/g, SITE_URL.replace(/^https?:\/\//, ''))
    .replace(/[ \t]+\n/g, '\n')
    .trim();
  if (!/quality roofing|\bQRS\b/i.test(text)) text = `QRS Roofing: ${text}`;
  if (!/reply stop/i.test(text)) text = `${text} Reply STOP to opt out.`;
  return text;
}
// How many text segments a message costs (160 GSM characters, 153 a segment when split; 70 / 67 when it has other characters, like emoji)
export function segments(text) {
  const t = String(text || '');
  const gsm = /^[\n\r A-Za-z0-9@£$¥èéùìòÇØøÅå_ÆæßÉ!"#¤%&'()*+,\-./:;<=>?¡ÄÖÑÜ§¿äöñüà^{}\\[~\]|€]*$/.test(t);
  const single = gsm ? 160 : 70;
  const part = gsm ? 153 : 67;
  return { length: t.length, gsm, count: t.length <= single ? 1 : Math.ceil(t.length / part) };
}

// ---------- Twilio
const apiBase = () => `https://api.twilio.com/2010-04-01/Accounts/${env('TWILIO_ACCOUNT_SID')}`;
const auth = () => `Basic ${Buffer.from(`${env('TWILIO_ACCOUNT_SID')}:${env('TWILIO_AUTH_TOKEN')}`).toString('base64')}`;
export const statusCallbackUrl = () => `${(env('SMS_WEBHOOK_BASE') || SITE_URL).replace(/\/+$/, '')}/api/sms/status/`;

// One text. Returns { ok, sid, status } or { ok: false, status, code, error }. Twilio's error 21610 = the number texted STOP to us.
export async function twilioSend({ to, body }) {
  if (!twilioReady()) return { ok: false, error: 'Twilio is not set up (TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN and a sender).' };
  const form = new URLSearchParams({ To: to, Body: body, StatusCallback: statusCallbackUrl() });
  if (env('TWILIO_MESSAGING_SERVICE_SID')) form.set('MessagingServiceSid', env('TWILIO_MESSAGING_SERVICE_SID'));
  else form.set('From', env('TWILIO_FROM_NUMBER'));
  try {
    const res = await fetch(`${apiBase()}/Messages.json`, {
      method: 'POST',
      headers: { Authorization: auth(), 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
      signal: AbortSignal.timeout(15000),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, status: res.status, code: data?.code, error: data?.message || `Twilio ${res.status}` };
    return { ok: true, sid: data.sid, status: data.status || 'queued' };
  } catch (err) {
    return { ok: false, status: 0, error: String(err?.message || err) };
  }
}

// Twilio signs every webhook: HMAC-SHA1 of the full URL followed by each POST field (sorted by name) as name + value, keyed with the auth
// token, in base64 (X-Twilio-Signature). The URL must be exactly the one set in Twilio, so a few spellings of it are tried.
export function twilioSignature(url, params, token = env('TWILIO_AUTH_TOKEN')) {
  const data = Object.keys(params)
    .sort()
    .reduce((acc, k) => acc + k + params[k], url);
  return createHmac('sha1', token).update(Buffer.from(data, 'utf-8')).digest('base64');
}
export function validTwilioRequest(request, params) {
  const token = env('TWILIO_AUTH_TOKEN');
  const given = request.headers.get('x-twilio-signature') || '';
  if (!token || !given) return false;
  const path = new URL(request.url).pathname;
  const search = new URL(request.url).search;
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || '';
  const urls = new Set([
    request.url,
    `https://${host}${path}${search}`,
    `${(env('SMS_WEBHOOK_BASE') || SITE_URL).replace(/\/+$/, '')}${path}${search}`,
  ]);
  for (const u of [...urls]) urls.add(u.endsWith('/') ? u.slice(0, -1) : u); // set with or without the trailing slash
  const a = Buffer.from(given);
  return [...urls].some((u) => {
    const b = Buffer.from(twilioSignature(u, params, token));
    return a.length === b.length && timingSafeEqual(a, b);
  });
}

// ---------- the tables
const UUID = /^[0-9a-f-]{36}$/i;
export async function isSuppressed(phone) {
  const rows = await dbRequest(`phone_suppressions?phone=eq.${encodeURIComponent(phone)}&select=phone&limit=1`);
  return Boolean(rows?.length);
}
export async function suppress(phone, reason = 'stop') {
  await dbRequest('phone_suppressions?on_conflict=phone', { method: 'POST', body: { phone, reason }, prefer: 'resolution=ignore-duplicates' });
  await dbRequest(`sms_enrollments?phone=eq.${encodeURIComponent(phone)}&state=eq.active`, { method: 'PATCH', body: { state: 'opted_out' } });
}
export async function unsuppress(phone) {
  await dbRequest(`phone_suppressions?phone=eq.${encodeURIComponent(phone)}`, { method: 'DELETE' });
}
// The lead a number belongs to: the newest lead with those last 10 digits
export async function leadForPhone(phone) {
  const d = last10(phone);
  if (d.length !== 10) return null;
  const rows = await dbRequest(`leads?phone_digits=eq.${d}&select=id,name,phone,email,status,service,source,page,landing_page,zip,address,roof_type,contact_consent,created_at&order=created_at.desc&limit=1`);
  return rows?.[0] || null;
}
export async function saveMessage(row) {
  const rows = await dbRequest('sms_messages', { method: 'POST', body: row, prefer: 'return=representation' });
  return rows?.[0] || null;
}
export async function threadFor({ leadId, phone }) {
  const filter = leadId && UUID.test(leadId) ? `lead_id=eq.${leadId}` : `phone=eq.${encodeURIComponent(phone)}`;
  return (await dbRequest(`sms_messages?${filter}&select=*&order=created_at.asc&limit=300`)) || [];
}

// Send a text and keep it. Checks the opt-out list and (unless the person texted us first, or `force` for a reply the team typed) consent.
// In a dry run (SMS_SENDING off) nothing goes to Twilio: the message is saved with status "dry-run" so the thread shows what would have gone.
export async function sendText({ lead, phone, body, kind = 'manual', campaignId = null, step = null, sentBy = null }) {
  const to = toE164(phone || lead?.phone);
  if (!to) return { ok: false, error: 'That isn’t a US mobile number.' };
  if (!String(body || '').trim()) return { ok: false, error: 'The text is empty.' };
  if (await isSuppressed(to)) return { ok: false, error: 'This number texted STOP. It can’t be texted until they text START.' };
  const live = sendingOn();
  const result = live ? await twilioSend({ to, body }) : { ok: true, sid: null, status: 'dry-run' };
  if (!result.ok && result.code === 21610) await suppress(to, 'twilio-21610');
  const row = await saveMessage({
    lead_id: lead?.id || null,
    phone: to,
    direction: 'out',
    kind,
    body,
    status: result.ok ? result.status : 'failed',
    twilio_sid: result.sid || null,
    error: result.ok ? null : String(result.error).slice(0, 300),
    campaign_id: campaignId,
    step,
    sent_by: sentBy,
  });
  return { ...result, live, message: row };
}

export const SMS_HELP_TEXT = `${BUSINESS.name}: roofing help at ${PHONE}. Msg frequency varies. Msg & data rates may apply. Reply STOP to opt out.`;
