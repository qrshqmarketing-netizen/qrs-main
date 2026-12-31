// Receives the request steps on /start/ (components/sections/StartStepper.jsx) and the Instant Quote drawer
// (components/widgets/InstantQuote.jsx), checks the fields and hands the lead to lib/leads.js (email + Google Sheet). A visitor who gave
// an email also gets the confirmation email in lib/autoReply.js.
import { CONSENT_VERSIONS } from '@/data/consent';
import { after } from 'next/server';
import { callrailStatus } from '@/lib/callrail';
import { FOUND_US_OPTIONS, ROOF_TYPES, SERVICE_OPTIONS, VISIT_TIMES } from '@/data/estimateOptions';
import { leadAttribution } from '@/lib/attribution';
import { sendAutoReply } from '@/lib/autoReply';
import { cleanPassword } from '@/lib/adminPassword';
import { deliverLead, leadChannelSettings, rateLimited } from '@/lib/leads';
import { postsTableStatus } from '@/lib/postsStore';
import { chatGptConversionsReady, sendChatGptLead } from '@/lib/chatgptConversions';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const list = (v, max = 6) => (Array.isArray(v) ? v.filter((s) => typeof s === 'string').slice(0, max).map((s) => s.slice(0, 40)) : []);
const num = (v, max) => (Number.isFinite(Number(v)) && Number(v) >= 0 ? Math.min(Math.round(Number(v)), max) : 0);
const usd = (n) => `$${n.toLocaleString('en-US')}`;

// The preferred visit date (YYYY-MM-DD): a real day from yesterday (the visitor's calendar can be a day behind ours) to about a year out.
// Anything else is left out; it never stops the request.
function visitDate(value) {
  const day = clip(value, 10);
  const at = Date.parse(`${day}T12:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || Number.isNaN(at) || new Date(at).toISOString().slice(0, 10) !== day) return '';
  const ahead = (at - Date.parse(`${new Date().toISOString().slice(0, 10)}T12:00:00Z`)) / 86400000;
  return ahead >= -1 && ahead <= 400 ? day : '';
}

// The Instant Quote's estimate as one readable line for the email and the spreadsheet
function quoteSummary(q) {
  const estimates = (Array.isArray(q.estimates) ? q.estimates.slice(0, 3) : [])
    .map((e) => `${clip(e?.material, 20)} ${usd(num(e?.low, 10000000))}–${usd(num(e?.high, 10000000))}${e?.monthly ? ` (about ${usd(num(e.monthly, 1000000))}/mo over ${num(q.termYears, 40)} years)` : ''}`)
    .join('; ');
  const m = q.measured && typeof q.measured === 'object' ? q.measured : null;
  return [
    estimates && `Estimate: ${estimates}`,
    num(q.sqft, 200000) && `Roof area: ${num(q.sqft, 200000).toLocaleString('en-US')} sq ft`,
    m && `Measured from satellite: ${num(m.sqft, 200000).toLocaleString('en-US')} sq ft, ${clip(m.pitch, 10)} pitch, ${num(m.sections, 500)} sections`,
    list(q.pitches).length && `Pitch: ${list(q.pitches).join(', ')}`,
    clip(q.stories, 20) && `Stories: ${clip(q.stories, 20)}`,
    list(q.roofTypes).length && `Current roof: ${list(q.roofTypes).join(', ')}`,
    clip(q.layers, 20) && `Shingle layers: ${clip(q.layers, 20)}`,
    num(q.parapetSqft, 200000) && `Parapet walls: ${num(q.parapetSqft, 200000).toLocaleString('en-US')} sq ft (inside face and top)`,
    Array.isArray(q.mix) && q.mix.length && `Marked sections: ${q.mix.slice(0, 3).map((x) => `${clip(x?.material, 12)} ${num(x?.sqft, 200000).toLocaleString('en-US')} sq ft`).join(' + ')}`,
  ]
    .filter(Boolean)
    .join(' · ');
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'bad request' }, { status: 400 });
  }

  // Bots fill in every field, including the hidden "website" one people never see. Answer as if it worked.
  if (clip(body?.website, 200)) return Response.json({ ok: true });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
  if (rateLimited(`lead:${ip}`)) return Response.json({ ok: false, error: 'too many requests' }, { status: 429 });

  // Setup check: a request carrying the LEADS_SHEET_SECRET in an x-leads-diagnostic header gets each channel's result and error back,
  // so email and spreadsheet problems can be traced without opening the server logs
  const secret = (process.env.LEADS_SHEET_SECRET || '').trim();
  const diagnostic = Boolean(secret) && request.headers.get('x-leads-diagnostic') === secret;
  // ...with "configCheck": true it only reports which channels have their settings on this deployment (nothing is sent or saved)
  // (and whether the blog articles table exists, and how many articles it holds)
  if (diagnostic && body?.configCheck === true) return Response.json({ ok: true, settings: { ...leadChannelSettings(), dashboardPassword: cleanPassword(process.env.ADMIN_PASSWORD).length >= 12, dashboardPasswordLength: cleanPassword(process.env.ADMIN_PASSWORD).length, dashboardPasswordHadQuotesOrName: cleanPassword(process.env.ADMIN_PASSWORD) !== String(process.env.ADMIN_PASSWORD || '').trim(), articles: await postsTableStatus(), callrail: await callrailStatus(), chatgptConversions: chatGptConversionsReady() } });

  // 'landing-page': the ad landing pages' hero form (components/landing/LandingPage.jsx), its own source in the CRM, the sheet and the email
  const source = ['instant-quote', 'landing-page'].includes(body?.source) ? body.source : 'estimate-form';
  const name = clip(body?.name, 120);
  const phone = clip(body?.phone, 40);
  const email = clip(body?.email, 200);
  // Any format people type a phone number in, as long as it has a full number's worth of digits
  const digits = phone.replace(/\D/g, '').length;
  if (!name || digits < 10 || digits > 15) return Response.json({ ok: false, error: 'name and phone are required' }, { status: 400 });
  if (email && !EMAIL_RE.test(email)) return Response.json({ ok: false, error: 'invalid email' }, { status: 400 });

  // A request sent from outside the US (December 31 2026: at least 16 of December's 68 counted requests came from abroad) is
  // still delivered, with a line saying so, but it isn't counted as a conversion in Google Analytics, Google Ads or ChatGPT ads (postLead in
  // lib/endpoints.js), so the ads don't learn from it. The country comes from Vercel's own header; without it nothing changes.
  const country = clip(request.headers.get('x-vercel-ip-country'), 2).toUpperCase();
  const abroad = Boolean(country) && country !== 'US';

  const page = clip(body?.page, 300);
  const lead = {
    source,
    name,
    phone,
    email,
    zip: clip(body?.zip, 10),
    foundUs: FOUND_US_OPTIONS.includes(body?.foundUs) ? body.foundUs : '',
    service: SERVICE_OPTIONS.includes(body?.service) ? body.service : source === 'instant-quote' ? 'Roof replacement' : '',
    roofType: ROOF_TYPES.includes(body?.roofType) ? body.roofType : '',
    preferredDate: visitDate(body?.preferredDate),
    preferredTime: VISIT_TIMES.includes(body?.preferredTime) ? body.preferredTime : '',
    address: clip(body?.address, 300),
    message: [clip(body?.message, 3000), abroad && `Sent from outside the US (${country}).`].filter(Boolean).join('\n'),
    quote: source === 'instant-quote' ? quoteSummary(body) : '',
    page: page.startsWith('/') ? page : '',
    // the consent wording the form showed (data/consent.js), for the text follow-ups
    consent: CONSENT_VERSIONS.includes(body?.consent) ? `form:${body.consent}` : '',
    ...leadAttribution(body?.utm),
  };

  // ...and with "autoReplyTest": true it sends only the confirmation email, marked TEST, to the email given (no lead email, no sheet row)
  if (diagnostic && body?.autoReplyTest === true) {
    try {
      return Response.json({ ok: true, autoReply: await sendAutoReply(lead, { test: true }) });
    } catch (err) {
      return Response.json({ ok: false, autoReply: 'failed', error: String(err?.message || err).slice(0, 300) }, { status: 502 });
    }
  }

  const result = await deliverLead(lead);
  // The confirmation goes out after the response, so the visitor doesn't wait on it; a failure only shows in the server log
  const confirm = () => sendAutoReply(lead);
  if (diagnostic) {
    const autoReply = result.delivered ? await confirm().catch((err) => `failed: ${String(err?.message || err).slice(0, 200)}`) : 'skipped';
    return Response.json({ ok: result.delivered, channels: { email: result.email, sheet: result.sheet, database: result.database, crm: result.crm, autoReply }, errors: result.errors });
  }
  if (result.delivered) after(() => confirm().catch((err) => console.error('[autoreply] failed:', err?.message || err)));
  // ChatGPT ads Conversions API (lib/chatgptConversions.js), with the pixel's event_id so the lead counts once
  if (result.delivered && !abroad) after(() => sendChatGptLead({ ...lead, visitorId: body?.visitorId }, request, body?.eventId).catch((err) => console.error('[chatgpt capi] failed:', err?.message || err)));
  // Local dev with nothing set up: accept the lead (it's in the server log). On the live site, say so when it
  // couldn't be delivered, so the form can ask the visitor to call instead.
  if (result.delivered || (!result.configured && process.env.NODE_ENV !== 'production')) return Response.json(abroad ? { ok: true, count: false } : { ok: true });
  return Response.json({ ok: false, error: 'not delivered' }, { status: result.configured ? 502 : 503 });
}
