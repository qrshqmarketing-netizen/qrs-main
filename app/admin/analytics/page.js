import Link from 'next/link';
import { redirect } from 'next/navigation';
import AdminIcon from '@/components/admin/AdminIcons';
import PageHead from '@/components/admin/PageHead';
import { isAdmin } from '@/lib/adminAuth';
import { leadAnalytics, RANGES } from '@/lib/leadAnalytics';
import { dbConfigured } from '@/lib/supabase';

// /admin/analytics/: where leads come from and what they turn into (owner, December 4 2026; lib/leadAnalytics.js). The range is in the address
// (?days=7|30|90|365). Traffic (visits, pages, searches) lives in Google Analytics and Search Console, linked at the bottom.
export const dynamic = 'force-dynamic';

const one = (v) => (Array.isArray(v) ? v[0] : v) || '';
const rate = (n, of) => (of ? `${Math.round((n / of) * 100)}%` : '–');
const week = (t) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Los_Angeles' });

function change(now, before) {
  if (!before) return now ? 'New this period' : 'No leads either period';
  const d = Math.round(((now - before) / before) * 100);
  return `${d > 0 ? '+' : ''}${d}% vs the ${before} before`;
}

function Table({ title, hint, rows, label, linkFor, empty }) {
  return (
    <section className="adm-an-block">
      <div className="adm-section-head">
        <h2>{title}</h2>
      </div>
      {hint && <p className="adm-hint adm-an-hint">{hint}</p>}
      {rows.length === 0 ? (
        <div className="adm-card adm-empty">
          <p>{empty || 'Nothing in this period yet.'}</p>
        </div>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-leads adm-an-table">
            <thead>
              <tr>
                <th scope="col">{label}</th>
                <th scope="col">Leads</th>
                <th scope="col">Worked</th>
                <th scope="col">Won</th>
                <th scope="col">Win rate</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const max = rows[0].leads || 1;
                return (
                  <tr key={r.key}>
                    <td data-label={label}>
                      <span className="adm-an-name">{linkFor ? <Link className="adm-link" href={linkFor(r.key)}>{r.key}</Link> : r.key}</span>
                      <span className="adm-an-meter" aria-hidden="true">
                        <i style={{ width: `${Math.max(4, (r.leads / max) * 100)}%` }} />
                      </span>
                    </td>
                    <td data-label="Leads">
                      <b>{r.leads}</b>
                    </td>
                    <td data-label="Worked">{rate(r.worked, r.leads)}</td>
                    <td data-label="Won">{r.won}</td>
                    <td data-label="Win rate">{rate(r.won, r.leads)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default async function AnalyticsPage({ searchParams }) {
  if (!(await isAdmin())) redirect('/admin/');
  const sp = (await searchParams) || {};
  const days = RANGES.includes(Number(one(sp.days))) ? Number(one(sp.days)) : 30;
  let a = null;
  let problem = '';
  if (!dbConfigured()) problem = 'Supabase is not connected to the site yet (SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel), so there are no leads to count.';
  else {
    try {
      a = await leadAnalytics(days);
    } catch (err) {
      problem = `Supabase said: ${err.message}`;
    }
  }
  const peak = a ? Math.max(1, ...a.weeks.map((w) => w.leads)) : 1;
  const leadsLink = (params) => `/admin/leads/?${new URLSearchParams(params).toString()}`;

  return (
    <div className="adm-page adm-page-wide">
      <PageHead
        crumbs={[{ label: 'Dashboard', href: '/admin/' }, { label: 'Analytics' }]}
        title="Analytics"
        text="Where your leads come from and what they turn into. Spam is left out of every number; phone calls are counted in CallRail."
        actions={
          <nav className="adm-segments" aria-label="Period">
            {RANGES.map((d) => (
              <Link key={d} href={`/admin/analytics/?days=${d}`} className={d === days ? 'on' : ''} aria-current={d === days ? 'true' : undefined}>
                {d === 365 ? '12 months' : `${d} days`}
              </Link>
            ))}
          </nav>
        }
      />
      {problem ? (
        <div className="adm-msg bad">{problem}</div>
      ) : (
        <>
          <section className="adm-stats" aria-label="At a glance">
            {[
              ['Leads', a.total, change(a.total, a.previous), 'leads'],
              ['Won', a.won, `${rate(a.won, a.total)} of leads · ${rate(a.worked, a.total)} worked`, 'check'],
              ['From paid ads', a.paid, `${rate(a.paid, a.total)} of leads`, 'target'],
              ['Waiting over 2 days', a.stale, `${a.fresh} still New in all`, 'clock'],
            ].map(([label, value, note, icon]) => (
              <div className="adm-stat" key={label}>
                <span className="adm-stat-icon">
                  <AdminIcon name={icon} />
                </span>
                <span className="adm-stat-label">{label}</span>
                <b>{value}</b>
                <small>{note}</small>
              </div>
            ))}
          </section>

          {/* Opportunities: what to act on today */}
          <section className="adm-an-block">
            <div className="adm-section-head">
              <h2>Opportunities</h2>
            </div>
            <ul className="adm-an-opps">
              {a.stale > 0 && (
                <li>
                  <b>{a.stale} lead{a.stale === 1 ? '' : 's'} still New after 2 days.</b> The sooner someone calls, the more of them turn into jobs.{' '}
                  <Link className="adm-link" href="/admin/leads/?status=new&sort=asc">Call the oldest first</Link>
                </li>
              )}
              {a.lost > 0 && (
                <li>
                  <b>{a.lost} lost lead{a.lost === 1 ? '' : 's'} in this period.</b> Worth a second try? Move them to Remarketing and the drip campaign follows up for you.{' '}
                  <Link className="adm-link" href="/admin/leads/?status=lost">See lost leads</Link>
                </li>
              )}
              {a.channels.filter((c) => c.leads >= 3 && c.won === 0).map((c) => (
                <li key={c.key}>
                  <b>{c.key}: {c.leads} leads, none won yet.</b> Check how they were followed up, or whether that channel brings the right jobs.
                </li>
              ))}
              {a.keywords[0] && (
                <li>
                  <b>Best ad keyword: “{a.keywords[0].key}”</b> with {a.keywords[0].leads} lead{a.keywords[0].leads === 1 ? '' : 's'}. Make sure it has budget and its own ad.
                </li>
              )}
              {a.zips[0] && (
                <li>
                  <b>Most leads from ZIP {a.zips[0].key}</b> ({a.zips[0].leads}). A project page or Google post from that area builds on it.
                </li>
              )}
              {a.spam > 0 && (
                <li>
                  <b>{a.spam} spam lead{a.spam === 1 ? '' : 's'}</b> marked and left out of these numbers.
                </li>
              )}
              {a.total === 0 && <li>No leads in this period yet.</li>}
            </ul>
          </section>

          <section className="adm-an-block">
            <div className="adm-section-head">
              <h2>Leads by week</h2>
            </div>
            <div className="adm-card adm-an-weeks" role="img" aria-label={`Leads per week: ${a.weeks.map((w) => `${week(w.start)} ${w.leads}`).join(', ')}`}>
              {a.weeks.map((w) => (
                <div className="adm-an-week" key={w.start} title={`Week of ${week(w.start)}: ${w.leads} leads, ${w.won} won`}>
                  <span className="adm-an-col">
                    <i style={{ height: `${(w.leads / peak) * 100}%` }} />
                    {w.won > 0 && <i className="won" style={{ height: `${(w.won / peak) * 100}%` }} />}
                  </span>
                  <b>{w.leads}</b>
                  <small>{week(w.start)}</small>
                </div>
              ))}
            </div>
            <p className="adm-hint adm-an-hint">Blue: leads that week. Gold: the ones marked Won.</p>
          </section>

          <div className="adm-an-grid">
            <Table title="By channel" label="Channel" rows={a.channels} hint="From each lead’s campaign tags and ad click: paid ads, the Google Business Profiles, organic search, the El Niño pop-ups, email." />
            <Table title="By form" label="Form" rows={a.sources} linkFor={(k) => leadsLink({ source: k })} hint="Which form or tool the request came through." />
            <Table title="By campaign" label="Campaign" rows={a.campaigns} empty="No tagged campaigns in this period." hint="The utm_campaign of the link the visitor arrived on (Google Ads, Google Business Profile, El Niño)." />
            <Table title="By ad keyword" label="Keyword" rows={a.keywords} empty="No ad keywords recorded in this period. They come from the ad landing pages’ tags (utm_term)." hint="The search keyword from Google Ads, when the ad’s link carries it." />
            <Table title="By landing page" label="First page" rows={a.landings} hint="The page each visitor first arrived on." />
            <Table title="By service" label="Service" rows={a.services} linkFor={(k) => leadsLink({ service: k })} hint="What they asked for." />
            <Table title="By ZIP code" label="ZIP" rows={a.zips} empty="No ZIP codes in this period." hint="Where the jobs are. Areas with many leads are worth a project page or Google post." />
          </div>

          <section className="adm-an-block">
            <div className="adm-section-head">
              <h2>Traffic</h2>
            </div>
            <div className="adm-an-links">
              <a className="adm-card" href="https://analytics.google.com/analytics/web/" target="_blank" rel="noreferrer">
                <b>Google Analytics</b>
                <span>Visits, pages, where visitors come from, phone taps and form leads by source.</span>
              </a>
              <a className="adm-card" href="https://search.google.com/search-console?resource_id=sc-domain:qualityroofingspecialists.com" target="_blank" rel="noreferrer">
                <b>Search Console</b>
                <span>The Google searches you show up for, positions and clicks.</span>
              </a>
              <a className="adm-card" href="https://ads.google.com/" target="_blank" rel="noreferrer">
                <b>Google Ads</b>
                <span>Spend, clicks and conversions per campaign and keyword.</span>
              </a>
              <a className="adm-card" href="https://app.callrail.com/" target="_blank" rel="noreferrer">
                <b>CallRail</b>
                <span>Phone calls by source, first-time callers and recordings.</span>
              </a>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
