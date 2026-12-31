// Where the browser sends the request form, the Instant Quote and the chat. By default the site's own routes (app/api/lead, app/api/chat);
// with NEXT_PUBLIC_LEAD_ENDPOINT / NEXT_PUBLIC_CHAT_ENDPOINT set (Vercel → Environment Variables) they go to the Supabase Edge Functions
// (supabase/functions/lead and chat: https://<project>.supabase.co/functions/v1/lead). If a function can't be reached or isn't set up yet
// (network error, 404, 5xx), the request is repeated once on the site's own route, so a visitor is never stranded while the functions are new.
// An answer that says the request itself was refused (400, 429) is final and is not repeated.
export const LEAD_ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || '/api/lead/';
export const SITE_LEAD_ENDPOINT = '/api/lead/';

import { visitorId } from '@/lib/visitor';

const final = (res) => res.ok || res.status === 400 || res.status === 429;

// One id per request, shared by the server's ChatGPT ads Conversions API event and the browser pixel / Google Ads transaction_id
// (rememberLead in lib/tracking.js picks it up), so each lead counts once.
export const LEAD_EVENT_KEY = 'qrs-lead-event';
// "count: false" in the answer (a request from outside the US, app/api/lead): the lead was delivered, but trackLead and rememberLead
// (lib/tracking.js) leave it out of the conversion counts.
export const LEAD_SKIP_KEY = 'qrs-lead-skip';
export async function postLead(payload, options = {}) {
  const res = await sendLead(payload, options);
  try {
    sessionStorage.removeItem(LEAD_SKIP_KEY);
    if (res.ok && (await res.clone().json())?.count === false) sessionStorage.setItem(LEAD_SKIP_KEY, '1');
  } catch {}
  return res;
}
async function sendLead(payload, options) {
  let eventId = '';
  try { eventId = crypto.randomUUID(); } catch { eventId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`; }
  try { sessionStorage.setItem(LEAD_EVENT_KEY, eventId); } catch {}
  // The browser's visitor id (lib/visitor.js), hashed by the server as the ChatGPT ads external ID, the same one the pixel sends
  let visitor = '';
  try { visitor = visitorId(); } catch {}
  payload = { ...payload, eventId, visitorId: visitor };
  const send = (url) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), ...options });
  if (LEAD_ENDPOINT === SITE_LEAD_ENDPOINT) return send(SITE_LEAD_ENDPOINT);
  try {
    const res = await send(LEAD_ENDPOINT);
    if (final(res)) return res;
  } catch {}
  return send(SITE_LEAD_ENDPOINT);
}
