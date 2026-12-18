// ChatGPT ads Conversions API (server to server): every delivered lead is also sent from the server as `lead_created`, with the same
// `id` as the browser pixel's event_id (sent by the form as `eventId`, so OpenAI counts the lead once). Docs:
// developers.openai.com/ads/conversions-api. Needs OPENAI_CONVERSIONS_API_KEY in Vercel (Ads Manager → Conversions → Conversion keys);
// without it nothing is sent. Email and phone are SHA-256 hashed here; the ZIP, IP and user agent go raw, as the API asks.
// The ad click's `oppref` and the browser's `obref` come from the pixel's first-party cookies (__oppref, __obref).
import { createHash } from 'node:crypto';
import { OPENAI_PIXEL_ID } from '@/data/site';

const ENDPOINT = 'https://bzr.openai.com/v1/events';
const sha = (v) => createHash('sha256').update(v, 'utf8').digest('hex');

function phoneDigits(phone) {
  let d = String(phone || '').replace(/\D/g, '').replace(/^0+/, '');
  if (d.length === 10) d = `1${d}`;
  return d.length >= 8 && d.length <= 15 ? d : '';
}

function cookie(header, name) {
  const m = String(header || '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  if (!m) return '';
  try { return decodeURIComponent(m[1]).slice(0, 500); } catch { return m[1].slice(0, 500); }
}

export function chatGptConversionsReady() {
  return Boolean(String(process.env.OPENAI_CONVERSIONS_API_KEY || '').trim());
}

export async function sendChatGptLead(lead, request, eventId) {
  const key = String(process.env.OPENAI_CONVERSIONS_API_KEY || '').trim();
  if (!key) return 'skipped: no key';
  const id = String(eventId || '').replace(/[^\w-]/g, '').slice(0, 100);
  if (!id) return 'skipped: no event id';
  const h = request.headers;
  const origin = 'https://qualityroofingspecialists.com';
  const email = String(lead.email || '').trim().toLowerCase();
  const phone = phoneDigits(lead.phone);
  const zip = String(lead.zip || '').match(/^\d{5}/)?.[0];
  const ip = String(h.get('x-forwarded-for') || '').split(',')[0].trim();
  const user = {};
  const obref = cookie(h.get('cookie'), '__obref');
  if (obref) user.obref = obref;
  // External ID: the browser's random visitor id the pixel also sends as external_id_sha256 (components/ui/ChatGptPixel.jsx), trimmed,
  // case kept, hashed (OpenAI: "a stable, pseudonymous customer identifier from your system"; at most three values per list)
  const visitor = String(lead.visitorId || '').trim();
  if (/^[a-z0-9-]{8,64}$/i.test(visitor)) user.external_ids_sha256 = [sha(visitor)];
  if (email) user.emails_sha256 = [sha(email)];
  if (phone) user.phone_numbers_sha256 = [sha(phone)];
  if (zip) user.postal_codes = [zip];
  if (ip) user.ip_address = ip;
  const ua = h.get('user-agent');
  if (ua) user.user_agent = ua.slice(0, 500);
  const event = {
    id,
    type: 'lead_created',
    timestamp_ms: Date.now(),
    source_url: origin + (lead.page || '/'),
    action_source: 'web',
    user,
    data: { type: 'customer_action' },
  };
  const oppref = cookie(h.get('cookie'), '__oppref');
  if (oppref) event.oppref = oppref;
  const res = await fetch(`${ENDPOINT}?pid=${OPENAI_PIXEL_ID}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ validate_only: false, events: [event] }),
  });
  if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 200)}`);
  return 'sent';
}
