import Link from 'next/link';
import { redirect } from 'next/navigation';
import PageHead from '@/components/admin/PageHead';
import SmsRunButton from '@/components/admin/SmsRunButton';
import SmsThread from '@/components/admin/SmsThread';
import { isAdmin } from '@/lib/adminAuth';
import { TEXTING_HOURS, inTextingHours, prettyPhone, sendingOn, toE164, twilioReady } from '@/lib/sms';
import { aiReady } from '@/lib/smsAi';
import { listThreads, threadView } from '@/lib/smsInbox';
import { dbConfigured } from '@/lib/supabase';

// /admin/texts/: every text conversation (owner, December 16 2026; lib/sms.js). The conversations at the left, newest first (unread ones bold,
// a dot when Claude has a draft waiting), the chosen one at the right. Above them, what is set up and what isn't, and "Run the text series now".
export const dynamic = 'force-dynamic';
const one = (v) => (Array.isArray(v) ? v[0] : v) || '';
const when = (iso) => new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' });

export default async function TextsPage({ searchParams }) {
  if (!(await isAdmin())) redirect('/admin/');
  const sp = (await searchParams) || {};
  const chosen = toE164(one(sp.phone));
  let threads = [];
  let view = null;
  let problem = '';
  if (!dbConfigured()) problem = 'Texts need the site’s Supabase settings (SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel).';
  else {
    try {
      threads = await listThreads();
      const phone = chosen || threads[0]?.phone;
      if (phone) view = await threadView({ phone });
    } catch (err) {
      problem = /PGRST205|does not exist|Could not find the table/i.test(err.message)
        ? 'The text tables are not set up yet. Run scripts/supabase-sms.sql once: Supabase dashboard → SQL Editor → New query → paste the file → Run.'
        : `Supabase said: ${err.message}`;
    }
  }
  const checks = [
    [twilioReady(), 'Twilio connected', 'Add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN and TWILIO_MESSAGING_SERVICE_SID (or TWILIO_FROM_NUMBER) in Vercel.'],
    [sendingOn(), 'Sending to real people', 'Off: texts are saved as a dry run. Set SMS_SENDING=on in Vercel once the A2P 10DLC campaign is approved.'],
    [aiReady(), 'Claude drafts replies', 'Add ANTHROPIC_API_KEY in Vercel for reply drafts.'],
    [inTextingHours(), `Inside texting hours now (${TEXTING_HOURS.label})`, `Outside texting hours (${TEXTING_HOURS.label}): automated texts wait.`],
  ];
  const pretty = view ? prettyPhone(view.phone) : '';
  return (
    <div className="adm-page adm-page-wide">
      <PageHead
        crumbs={[{ label: 'Dashboard', href: '/admin/' }, { label: 'Texts' }]}
        title="Texts"
        text="Text conversations with leads. A campaign can text a lead after its last email; replies land here and on the lead’s page, and Claude drafts an answer for you to check and send."
        actions={<SmsRunButton />}
      />
      <ul className="sms-checks">
        {checks.map(([ok, yes, no]) => (
          <li key={yes} className={ok ? 'ok' : 'no'}>
            {ok ? yes : no}
          </li>
        ))}
      </ul>
      {problem ? (
        <p className="adm-msg warn">{problem}</p>
      ) : (
        <div className="sms-inbox">
          <nav className="sms-threads" aria-label="Conversations">
            {threads.length === 0 && <p className="adm-note">No texts yet. They show here once a campaign texts a lead or someone texts your Twilio number.</p>}
            {threads.map((t) => (
              <Link key={t.phone} href={`/admin/texts/?phone=${encodeURIComponent(t.phone)}`} className={'sms-thread' + (view?.phone === t.phone ? ' is-on' : '') + (t.unread ? ' unread' : '')}>
                <b>
                  {t.lead?.name || prettyPhone(t.phone)}
                  {t.draft && <i className="sms-dot" title="Claude draft waiting" />}
                </b>
                <span className="s">
                  {t.last.direction === 'in' ? '' : 'You: '}
                  {t.last.body.slice(0, 70)}
                </span>
                <span className="s">
                  {when(t.last.created_at)}
                  {t.unread ? ` · ${t.unread} new` : ''}
                </span>
              </Link>
            ))}
          </nav>
          <div className="sms-pane">
            {view ? (
              <>
                {view.lead && (
                  <p className="adm-note">
                    <Link href={`/admin/leads/${view.lead.id}/`}>Open {view.lead.name || 'the lead'}’s page</Link>
                    {view.lead.status ? ` · ${view.lead.status}` : ''}
                  </p>
                )}
                <SmsThread phone={view.phone} pretty={pretty} lead={view.lead} messages={view.messages} suppressed={view.suppressed} consent={view.consent} textedUs={view.textedUs} live={sendingOn()} ai={aiReady()} />
              </>
            ) : (
              <p className="adm-note">Choose a conversation.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
