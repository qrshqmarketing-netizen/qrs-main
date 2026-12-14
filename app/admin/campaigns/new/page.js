import { redirect } from 'next/navigation';
import CampaignEditor from '@/components/admin/CampaignEditor';
import PageHead from '@/components/admin/PageHead';
import { currentAdmin } from '@/lib/adminAuth';
import { EL_NINO_TEMPLATE, RECOMMENDED } from '@/lib/drips';

// /admin/campaigns/new/: a new campaign, started from the El Niño series (lib/drips.js EL_NINO_TEMPLATE) or ?template=<key> (one of the
// recommended series, lib/campaignTemplates.js), paused until "Start sending"
export default async function NewCampaignPage({ searchParams }) {
  const who = await currentAdmin();
  if (!who) redirect('/admin/');
  const key = String((await searchParams)?.template || '');
  const start = RECOMMENDED.find((t) => t.key === key) || EL_NINO_TEMPLATE;
  return (
    <div className="adm-page">
      <PageHead crumbs={[{ label: 'Dashboard', href: '/admin/' }, { label: 'Campaigns', href: '/admin/campaigns/' }, { label: 'New' }]} title="New campaign" text={`Starts from the “${start.name}” series. Change the emails, save it, send yourself a test, then start sending.`} />
      <CampaignEditor campaign={{ ...start, active: false }} me={who.email || ''} />
    </div>
  );
}
