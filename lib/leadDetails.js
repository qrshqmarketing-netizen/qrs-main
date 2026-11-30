// The optional details a visitor adds on the thank-you page after a request (owner, November 30 2026: "get accurate info"). The lead is already
// delivered by then; these follow it. /api/lead/ hands the browser a signed reference (`leadRef`) for the lead it just delivered; the thank-you page
// sends it back with the details (app/api/lead/details/route.js), which go to the team as a short follow-up email and are added to the lead's
// row in Supabase. The reference is signed and expires after 3 hours, so nobody can attach text to someone else's lead.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { BUSINESS, LEADS_EMAIL } from '@/data/site';
import { dbRequest } from '@/lib/supabase';

const env = (name) => (process.env[name] || '').trim();
const key = () => env('UNSUBSCRIBE_SECRET') || env('SUPABASE_SECRET_KEY') || env('SUPABASE_SERVICE_ROLE_KEY') || env('LEADS_SHEET_SECRET') || 'dev-only';
const sign = (text) => createHmac('sha256', key()).update(`lead-details:${text}`).digest('base64url').slice(0, 24);
const MAX_AGE = 3 * 60 * 60 * 1000;

export function leadRef(lead) {
  const body = Buffer.from(JSON.stringify({ p: String(lead.phone || '').replace(/\D/g, '').slice(-10), n: String(lead.name || '').slice(0, 80), t: Date.now() })).toString('base64url');
  return `${body}.${sign(body)}`;
}

export function readLeadRef(ref) {
  const [body, sig] = String(ref || '').split('.');
  if (!body || !sig) return null;
  const want = Buffer.from(sign(body));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, 'base64url').toString());
    if (!data?.p || Date.now() - Number(data.t) > MAX_AGE) return null;
    return data;
  } catch {
    return null;
  }
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// The details as labelled lines, in a fixed order, leaving out what wasn't answered
export function detailLines(d) {
  return [
    ['Property', d.propertyType],
    ['Roof age', d.roofAge],
    ['Noticed', (d.noticed || []).join(', ')],
    ['Best time to call', d.callTime],
    ['Address', d.address],
    ['Notes', d.notes],
  ].filter(([, v]) => v);
}

async function emailTeam(ref, lines) {
  const resend = env('RESEND_API_KEY');
  if (!resend) return 'off';
  const to = (env('LEADS_TO_EMAIL') || LEADS_EMAIL).split(',').map((s) => s.trim()).filter(Boolean);
  const address = ((env('LEADS_FROM_EMAIL') || 'onboarding@resend.dev').match(/<([^>]+)>/) || [, env('LEADS_FROM_EMAIL') || 'onboarding@resend.dev'])[1].trim();
  const who = [ref.n, ref.p && `(${ref.p.slice(0, 3)}) ${ref.p.slice(3, 6)}-${ref.p.slice(6)}`].filter(Boolean).join(' ');
  const subject = `More details for the website request from ${who}`;
  const text = [`${who} added these details after sending their request:`, '', ...lines.map(([k, v]) => `${k}: ${v}`)].join('\n');
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#10243a"><h2 style="margin:0 0 12px;color:#062d57">More details for a request</h2><p style="margin:0 0 16px;color:#5a6b82">${esc(who)} added these after sending their request.</p><table style="border-collapse:collapse">${lines.map(([k, v]) => `<tr><th style="padding:6px 14px 6px 0;text-align:left;vertical-align:top;color:#5a6b82;font-weight:600">${esc(k)}</th><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}</table></div>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${resend}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: `${BUSINESS.name} <${address}>`, to, reply_to: to[0], subject, text, html }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
  return 'sent';
}

// Adds the details to the newest lead with that phone number from the last 3 hours (the request the reference was made for)
async function addToRow(ref, lines) {
  if (!env('SUPABASE_URL') || !(env('SUPABASE_SECRET_KEY') || env('SUPABASE_SERVICE_ROLE_KEY'))) return 'off';
  const since = new Date(Number(ref.t) - 5 * 60 * 1000).toISOString();
  const rows = await dbRequest(`leads?select=id,message&phone_digits=eq.${encodeURIComponent(ref.p)}&captured_at=gte.${encodeURIComponent(since)}&order=captured_at.desc&limit=1`);
  const row = Array.isArray(rows) ? rows[0] : null;
  if (!row) return 'not found';
  const added = `More details (added on the thank-you page):\n${lines.map(([k, v]) => `${k}: ${v}`).join('\n')}`;
  const message = [row.message, added].filter(Boolean).join('\n\n').slice(0, 6000);
  await dbRequest(`leads?id=eq.${encodeURIComponent(row.id)}`, { method: 'PATCH', body: { message }, prefer: 'return=minimal' });
  return 'sent';
}

export async function deliverLeadDetails(ref, details) {
  const lines = detailLines(details);
  if (!lines.length) return { delivered: false, empty: true };
  const [email, database] = await Promise.allSettled([emailTeam(ref, lines), addToRow(ref, lines)]);
  const value = (r) => (r.status === 'fulfilled' ? r.value : 'failed');
  if (email.status === 'rejected') console.error('[lead details] email failed:', email.reason?.message || email.reason);
  if (database.status === 'rejected') console.error('[lead details] database failed:', database.reason?.message || database.reason);
  return { delivered: value(email) === 'sent' || value(database) === 'sent', email: value(email), database: value(database) };
}
