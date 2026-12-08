import { currentAdmin, sameOrigin } from '@/lib/adminAuth';
import { listLeads } from '@/lib/adminLeads';
import { deleteMeasurement, isMissingTable, saveMeasurement } from '@/lib/roofMeasurements';

// POST from the measuring workspace (/admin/measure/, components/admin/RoofWorkspace.jsx). Admins only, from the site's own pages.
//   { action: 'save', id?, name, address, lat, lng, lead_id, notes, data, summary }  → { ok, row }
//   { action: 'delete', id }
//   { action: 'leads', q }  → { ok, leads: [{ id, name, address, phone }] }  (to link a measurement to a lead)
const fail = (status, error) => Response.json({ ok: false, error }, { status });

export async function POST(request) {
  if (!(await sameOrigin())) return fail(403, 'Not allowed.');
  const who = await currentAdmin();
  if (!who) return fail(401, 'Your session ended. Log in again.');
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, 'Bad request.');
  }
  try {
    if (body?.action === 'leads') {
      const { leads } = await listLeads({ q: String(body.q || '').slice(0, 80), limit: 8 });
      return Response.json({ ok: true, leads: (leads || []).map((l) => ({ id: l.id, name: l.name, address: l.address || l.zip, phone: l.phone })) });
    }
    if (body?.action === 'delete') {
      const r = await deleteMeasurement(body.id);
      return r.ok ? Response.json({ ok: true }) : fail(400, r.error);
    }
    if (body?.action === 'save') {
      const r = await saveMeasurement(body, who);
      return r.ok ? Response.json({ ok: true, row: r.row }) : fail(400, r.error);
    }
    return fail(400, 'Unknown action.');
  } catch (err) {
    console.error('[admin measurements]', err.message);
    if (isMissingTable(err)) return fail(503, 'The measurements table is not set up yet. Run scripts/supabase-roof-measurements.sql once in the Supabase SQL Editor.');
    return fail(502, 'Supabase did not accept the change. Try again in a moment.');
  }
}
