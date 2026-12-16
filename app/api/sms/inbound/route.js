// Twilio posts every text sent to our number here (owner, December 16 2026; set it in Twilio: the messaging service's Integration →
// "Send a webhook", or the phone number's "A message comes in", to https://qualityroofingspecialists.com/api/sms/inbound/, HTTP POST).
// Only requests signed with our Twilio auth token are taken. STOP / START / HELP are recorded (Twilio answers them itself); any other text is
// saved on the lead's thread, stops that lead's automated texts (a person takes it from here), emails the team and, with ANTHROPIC_API_KEY,
// gets a Claude draft reply waiting for the team's OK at /admin/texts/. The answer to Twilio is an empty TwiML response (no automatic reply).
import { after } from 'next/server';
import { BUSINESS, LEADS_EMAIL, SITE_URL } from '@/data/site';
import { dbRequest } from '@/lib/supabase';
import { keywordOf, leadForPhone, prettyPhone, saveMessage, suppress, threadFor, toE164, unsuppress, validTwilioRequest } from '@/lib/sms';
import { aiReady, draftReply } from '@/lib/smsAi';

export const dynamic = 'force-dynamic';
const twiml = () => new Response('<?xml version="1.0" encoding="UTF-8"?><Response></Response>', { headers: { 'Content-Type': 'text/xml' } });
const env = (name) => (process.env[name] || '').trim();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function notifyTeam({ lead, phone, body }) {
  const key = env('RESEND_API_KEY');
  const fromAddr = (env('LEADS_FROM_EMAIL').match(/<([^>]+)>/) || [, env('LEADS_FROM_EMAIL')])[1]?.trim();
  const to = (env('LEADS_TO_EMAIL') || LEADS_EMAIL).split(',').map((s) => s.trim()).filter(Boolean);
  if (!key || !fromAddr || !to.length) return;
  const who = lead?.name ? `${lead.name} (${prettyPhone(phone)})` : prettyPhone(phone);
  const link = `${SITE_URL}/admin/texts/?phone=${encodeURIComponent(phone)}`;
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: `${BUSINESS.name} <${fromAddr}>`,
      to,
      subject: `New text from ${who}`,
      text: `${who} texted:\n\n${body}\n\nReply from the dashboard: ${link}`,
      html: `<p><b>${esc(who)}</b> texted:</p><blockquote style="margin:0 0 16px;padding:10px 14px;border-left:3px solid #d4b572;background:#f6f4ef">${esc(body)}</blockquote><p><a href="${esc(link)}">Reply from the dashboard</a></p>`,
    }),
    signal: AbortSignal.timeout(10000),
  }).catch((err) => console.error('[sms] team email failed:', err.message));
}

export async function POST(request) {
  const params = Object.fromEntries(await request.formData());
  if (!validTwilioRequest(request, params)) return new Response('Forbidden', { status: 403 });
  const phone = toE164(params.From);
  const body = String(params.Body || '').slice(0, 1600);
  if (!phone) return twiml();
  try {
    // Twilio can deliver the same message twice; keep it once
    if (params.MessageSid && (await dbRequest(`sms_messages?twilio_sid=eq.${encodeURIComponent(params.MessageSid)}&select=id&limit=1`))?.length) return twiml();
    const lead = await leadForPhone(phone);
    const kw = keywordOf(body);
    await saveMessage({ lead_id: lead?.id || null, phone, direction: 'in', kind: 'inbound', body: body || '(no text)', status: 'received', twilio_sid: params.MessageSid || null });
    if (kw === 'stop') {
      await suppress(phone, 'stop');
      return twiml();
    }
    if (kw === 'start') {
      await unsuppress(phone);
      return twiml();
    }
    if (kw === 'help') return twiml();
    // a real reply: the automated series stops for this number, a person takes over
    await dbRequest(`sms_enrollments?phone=eq.${encodeURIComponent(phone)}&state=eq.active`, { method: 'PATCH', body: { state: 'replied' } });
    after(async () => {
      await notifyTeam({ lead, phone, body });
      if (!aiReady()) return;
      const thread = await threadFor({ leadId: lead?.id, phone });
      const draft = await draftReply({ lead, thread });
      if (draft.ok) await saveMessage({ lead_id: lead?.id || null, phone, direction: 'out', kind: 'ai', body: draft.text, status: 'draft' });
      else console.warn('[sms] no draft:', draft.error);
    });
  } catch (err) {
    console.error('[sms inbound]', err.message);
  }
  return twiml();
}
