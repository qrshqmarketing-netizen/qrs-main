import { redirect } from 'next/navigation';
import PageHead from '@/components/admin/PageHead';
import RoofWorkspace from '@/components/admin/RoofWorkspace';
import { isAdmin } from '@/lib/adminAuth';
import { getLead } from '@/lib/adminLeads';

// /admin/measure/new/?address=…&lead=<id>: a new measurement, for an address typed here or a lead's address (the lead page's "Measure this
// roof" button links it to that lead)
export const dynamic = 'force-dynamic';
const one = (v) => (Array.isArray(v) ? v[0] : v) || '';

export default async function NewMeasurePage({ searchParams }) {
  if (!(await isAdmin())) redirect('/admin/');
  const sp = (await searchParams) || {};
  const lead = one(sp.lead) ? await getLead(one(sp.lead)).catch(() => null) : null;
  const address = one(sp.address).slice(0, 300) || [lead?.address, lead?.zip].filter(Boolean).join(', ');
  return (
    <div className="adm-page adm-page-wide">
      <PageHead
        crumbs={[{ label: 'Dashboard', href: '/admin/' }, { label: 'Roof measure', href: '/admin/measure/' }, { label: 'New' }]}
        title="New measurement"
        text={lead ? `For ${lead.name || 'this lead'}. Check that the right building is outlined before you measure.` : 'Type an address, check the right building is outlined, then edit, measure and save.'}
      />
      <RoofWorkspace startAddress={address} lead={lead ? { id: lead.id, name: lead.name || lead.phone || 'Lead', address } : null} />
    </div>
  );
}
