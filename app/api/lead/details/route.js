// The optional "Help us come prepared" details from the thank-you page (components/sections/LeadDetails.jsx; owner, November 30 2026). Needs the
// signed reference /api/lead/ gave the browser for the request just sent (lib/leadDetails.js), so details can only follow a real, recent lead.
// Every answer is checked against the lists in data/estimateOptions.js; free text is cut to length.
import { CALL_TIMES, NOTICED_OPTIONS, PROPERTY_TYPES, ROOF_AGES } from '@/data/estimateOptions';
import { deliverLeadDetails, readLeadRef } from '@/lib/leadDetails';
import { rateLimited } from '@/lib/leads';

const clip = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const pick = (v, list) => (list.includes(v) ? v : '');

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'bad request' }, { status: 400 });
  }
  if (clip(body?.website, 200)) return Response.json({ ok: true });
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
  if (rateLimited(`lead-details:${ip}`)) return Response.json({ ok: false, error: 'too many requests' }, { status: 429 });
  const ref = readLeadRef(body?.ref);
  if (!ref) return Response.json({ ok: false, error: 'expired' }, { status: 400 });
  const details = {
    propertyType: pick(body?.propertyType, PROPERTY_TYPES),
    roofAge: pick(body?.roofAge, ROOF_AGES),
    noticed: Array.isArray(body?.noticed) ? body.noticed.filter((n) => NOTICED_OPTIONS.includes(n)).slice(0, NOTICED_OPTIONS.length) : [],
    callTime: pick(body?.callTime, CALL_TIMES),
    address: clip(body?.address, 200),
    notes: clip(body?.notes, 1000),
  };
  const result = await deliverLeadDetails(ref, details);
  if (result.empty) return Response.json({ ok: false, error: 'nothing to add' }, { status: 400 });
  return result.delivered ? Response.json({ ok: true }) : Response.json({ ok: false, error: 'not delivered' }, { status: 502 });
}
