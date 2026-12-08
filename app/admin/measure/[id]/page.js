import { notFound, redirect } from 'next/navigation';
import PageHead from '@/components/admin/PageHead';
import RoofWorkspace from '@/components/admin/RoofWorkspace';
import { isAdmin } from '@/lib/adminAuth';
import { getLead } from '@/lib/adminLeads';
import { getMeasurement } from '@/lib/roofMeasurements';

// /admin/measure/<id>/: a saved measurement, opened on its building with its edits and measurements
export const dynamic = 'force-dynamic';

export default async function MeasurementPage({ params }) {
  if (!(await isAdmin())) redirect('/admin/');
  const row = await getMeasurement((await params).id).catch(() => null);
  if (!row) notFound();
  const lead = row.lead_id ? await getLead(row.lead_id).catch(() => null) : null;
  const updated = new Date(row.updated_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Los_Angeles' });
  return (
    <div className="adm-page adm-page-wide">
      <PageHead
        crumbs={[{ label: 'Dashboard', href: '/admin/' }, { label: 'Roof measure', href: '/admin/measure/' }, { label: row.name || row.address }]}
        title={row.name || row.address}
        text={`Last saved ${updated}${row.updated_by ? ` by ${row.updated_by}` : ''}`}
      />
      <RoofWorkspace saved={row} lead={lead ? { id: lead.id, name: lead.name || lead.phone || 'Lead', address: lead.address } : null} />
    </div>
  );
}
