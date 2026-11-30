// The browser side of the optional details step (lib/leadDetails.js): keeps the signed reference /api/lead/ returned for the request just sent,
// for the thank-you page (components/sections/LeadDetails.jsx). sessionStorage only; nothing happens if it is blocked or the answer had no `ref`.
import { session } from '@/lib/storage';

export const LEAD_REF_KEY = 'qrs-lead-ref';

export function rememberLeadRef(answer, name) {
  if (answer && typeof answer.ref === 'string') session.set(LEAD_REF_KEY, JSON.stringify({ ref: answer.ref, name: String(name || '').split(/\s+/)[0].slice(0, 40) }));
}

export function readLeadRef() {
  try {
    const v = JSON.parse(session.get(LEAD_REF_KEY) || 'null');
    return v && typeof v.ref === 'string' ? v : null;
  } catch {
    return null;
  }
}

export const forgetLeadRef = () => session.remove(LEAD_REF_KEY);
