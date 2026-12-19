// Saved roof measurements for the team workspace (owner, December 8 2026; table in scripts/supabase-roof-measurements.sql). Server only:
// every call goes through the secret key (lib/supabase.js), from the dashboard pages and app/api/admin/measurements.

import { dbRequest } from './supabase';

const UUID = /^[0-9a-f-]{36}$/i;
const LIST = 'id,name,address,lat,lng,lead_id,summary,created_by,updated_by,created_at,updated_at';
const text = (v, max) => {
  const s = String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
  return s || null;
};
const clean = (q) => String(q || '').replace(/[^\p{L}\p{N}\s#.,'-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);

export const isMissingTable = (err) => /PGRST205|does not exist|Could not find the table/i.test(err?.message || '');

export async function listMeasurements({ q = '', leadId = '', limit = 100 } = {}) {
  const parts = [`select=${LIST}`, 'order=updated_at.desc', `limit=${Math.min(200, limit)}`];
  if (UUID.test(leadId)) parts.push(`lead_id=eq.${leadId}`);
  const words = clean(q);
  if (words) {
    // Double-quoted, because an address has commas ("13211 W Washington Blvd, LA, CA") and PostgREST reads an unquoted comma inside
    // or=(…) as the start of the next condition (PGRST100 "failed to parse logic tree"). clean() leaves no quotes or backslashes.
    const like = encodeURIComponent(`"*${words}*"`);
    parts.push(`or=(name.ilike.${like},address.ilike.${like})`);
  }
  return (await dbRequest(`roof_measurements?${parts.join('&')}`)) || [];
}

export async function getMeasurement(id) {
  if (!UUID.test(String(id))) return null;
  const rows = await dbRequest(`roof_measurements?id=eq.${id}&select=*&limit=1`);
  return rows?.[0] || null;
}

// The fields the dashboard may set, checked: a real address and position, a lead id or none, and the edits and numbers as plain objects
// of a sensible size
export function cleanMeasurement(input) {
  const errors = [];
  const lat = Number(input?.lat), lng = Number(input?.lng);
  if (!Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lng) || Math.abs(lng) > 180) errors.push('The roof’s position is missing.');
  const address = text(input?.address, 300);
  if (!address) errors.push('The address is missing.');
  const lead = input?.lead_id ? String(input.lead_id) : null;
  if (lead && !UUID.test(lead)) errors.push('That lead was not found.');
  const plain = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const data = plain(input?.data), summary = plain(input?.summary);
  if (JSON.stringify(data).length > 300000) errors.push('Too many shapes and measurements to save.');
  if (JSON.stringify(summary).length > 5000) errors.push('The summary is too long.');
  return {
    errors,
    fields: { name: text(input?.name, 120), address, lat, lng, lead_id: lead, notes: String(input?.notes ?? '').trim().slice(0, 5000) || null, data, summary },
  };
}

export async function saveMeasurement(input, who) {
  const { errors, fields } = cleanMeasurement(input);
  if (errors.length) return { ok: false, error: errors.join(' ') };
  const by = who?.email || who?.name || null;
  if (input?.id) {
    if (!UUID.test(String(input.id))) return { ok: false, error: 'That measurement was not found.' };
    const rows = await dbRequest(`roof_measurements?id=eq.${input.id}`, {
      method: 'PATCH',
      body: { ...fields, updated_by: by, updated_at: new Date().toISOString() },
      prefer: 'return=representation',
    });
    return rows?.[0] ? { ok: true, row: rows[0] } : { ok: false, error: 'That measurement was not found.' };
  }
  const rows = await dbRequest('roof_measurements', { method: 'POST', body: { ...fields, created_by: by, updated_by: by }, prefer: 'return=representation' });
  return { ok: true, row: rows?.[0] };
}

export async function deleteMeasurement(id) {
  if (!UUID.test(String(id))) return { ok: false, error: 'That measurement was not found.' };
  await dbRequest(`roof_measurements?id=eq.${id}`, { method: 'DELETE' });
  return { ok: true };
}
