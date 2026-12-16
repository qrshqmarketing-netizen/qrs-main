import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import AdminIcon from '@/components/admin/AdminIcons';
import LeadDelete from '@/components/admin/LeadDelete';
import LeadEditor from '@/components/admin/LeadEditor';
import PageHead from '@/components/admin/PageHead';
import SmsThread from '@/components/admin/SmsThread';
import { isAdmin } from '@/lib/adminAuth';
import { getLead, LEAD_STATUSES } from '@/lib/adminLeads';
import { listMeasurements } from '@/lib/roofMeasurements';
import { prettyPhone, sendingOn } from '@/lib/sms';
import { aiReady } from '@/lib/smsAi';
import { threadView } from '@/lib/smsInbox';

// /admin/leads/<id>/: one lead. Call, email, Edit and Delete buttons, the status and notes the team keeps (LeadEditor), then everything the lead sent: the job
// details, their message, the Instant Quote estimate, the chat transcript and where they came from (page, campaign tags).
const DETAILS = [
  ['source', 'Came in through'],
  ['service', 'What they need'],
  ['roof_type', 'Roof type'],
  ['address', 'Address'],
  ['zip', 'ZIP code'],
  ['preferred_date', 'Preferred date'],
  ['preferred_time', 'Preferred time'],
  ['found_us', 'How they found us'],
  ['contact_consent', 'Consent to calls & texts'],
  ['page', 'Sent from page'],
  ['landing_page', 'First page'],
  ['utm_source', 'Campaign source'],
  ['utm_medium', 'Campaign medium'],
  ['utm_campaign', 'Campaign'],
];

export default async function LeadPage({ params }) {
  if (!(await isAdmin())) redirect('/admin/');
  const lead = await getLead((await params).id).catch(() => null);
  if (!lead) notFound();
  const received = new Date(lead.created_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Los_Angeles' });
  const name = lead.name || lead.phone || lead.email || 'Lead';
  // Roof measurements linked to this lead (/admin/measure/); none, or no table yet, shows just the button
  const measurements = await listMeasurements({ leadId: lead.id, limit: 10 }).catch(() => []);
  // Their texts (lib/smsInbox.js); none until scripts/supabase-sms.sql is run, or when the phone isn't a US number
  const texts = lead.phone ? await threadView({ leadId: lead.id }).catch(() => null) : null;

  return (
    <div className="adm-page">
      <PageHead
        crumbs={[{ label: 'Dashboard', href: '/admin/' }, { label: 'Leads', href: '/admin/leads/' }, { label: name }]}
        title={name}
        text={`Received ${received} (Pacific time)`}
        actions={
          <>
            {lead.phone && (
              <a className="adm-btn adm-btn-primary" href={`tel:${lead.phone.replace(/[^\d+]/g, '')}`}>
                <AdminIcon name="phone" /> Call {lead.phone}
              </a>
            )}
            {lead.email && (
              <a className="adm-btn adm-btn-line" href={`mailto:${lead.email}`}>
                <AdminIcon name="mail" /> Email
              </a>
            )}
            <Link className="adm-btn" href={`/admin/measure/new/?lead=${lead.id}`}>
              <AdminIcon name="ruler" /> Measure this roof
            </Link>
            <Link className="adm-btn" href={`/admin/leads/${lead.id}/edit/`}>
              <AdminIcon name="edit" /> Edit
            </Link>
            <LeadDelete id={lead.id} name={name} />
          </>
        }
      />
      <div className="adm-split">
        <div className="adm-stack">
          <section className="adm-card">
            <h2>Details</h2>
            <dl className="adm-dl">
              {DETAILS.filter(([k]) => lead[k]).map(([k, label]) => (
                <div key={k}>
                  <dt>{label}</dt>
                  <dd>{String(lead[k])}</dd>
                </div>
              ))}
            </dl>
          </section>
          {measurements.length > 0 && (
            <section className="adm-card">
              <h2>Roof measurements</h2>
              <ul className="adm-dl">
                {measurements.map((m) => (
                  <li key={m.id}>
                    <Link href={`/admin/measure/${m.id}/`}>{m.name || m.address}</Link>
                    {m.summary?.sqft ? ` · ${Math.round(m.summary.sqft).toLocaleString('en-US')} sq ft` : ''}
                    {m.summary?.squares ? ` · ${m.summary.squares} squares` : ''}
                    {m.summary?.pitch != null ? ` · ${m.summary.pitch}/12` : ''}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {texts && <SmsThread compact phone={texts.phone} pretty={prettyPhone(texts.phone)} lead={texts.lead} messages={texts.messages} suppressed={texts.suppressed} consent={texts.consent} textedUs={texts.textedUs} live={sendingOn()} ai={aiReady()} />}
          {lead.message && (
            <section className="adm-card">
              <h2>Message</h2>
              <p className="adm-pre">{lead.message}</p>
            </section>
          )}
          {lead.quote && (
            <section className="adm-card">
              <h2>Instant Quote</h2>
              <p className="adm-pre">{lead.quote}</p>
            </section>
          )}
          {lead.transcript && (
            <section className="adm-card">
              <h2>Chat</h2>
              <p className="adm-pre">{lead.transcript}</p>
            </section>
          )}
        </div>
        <LeadEditor id={lead.id} status={lead.status || 'new'} notes={lead.notes || ''} statuses={LEAD_STATUSES} />
      </div>
    </div>
  );
}
