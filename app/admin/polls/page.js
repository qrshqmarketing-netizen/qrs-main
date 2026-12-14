import Link from 'next/link';
import { redirect } from 'next/navigation';
import AdminIcon from '@/components/admin/AdminIcons';
import PageHead from '@/components/admin/PageHead';
import { isAdmin } from '@/lib/adminAuth';
import { listPolls, missingTables, pollsReady, welcomeStats } from '@/lib/polls';

// /admin/polls/ (owner, December 14 2026; lib/polls.js, tables in scripts/supabase-polls.sql): the "Why I'm here" welcome pop-up's choices
// (components/widgets/WelcomeModal.jsx), then the site polls the team runs to learn which topics, content and articles visitors want.
export const dynamic = 'force-dynamic';

const RANGES = [7, 30, 90, 365];
const one = (v) => (Array.isArray(v) ? v[0] : v) || '';
const day = (iso) => (iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/Los_Angeles' }) : '–');
const WHERE = { articles: 'End of articles', site: 'Card on any page' };

export default async function PollsPage({ searchParams }) {
  if (!(await isAdmin())) redirect('/admin/');
  const sp = (await searchParams) || {};
  const days = RANGES.includes(Number(one(sp.days))) ? Number(one(sp.days)) : 30;
  let welcome = null;
  let polls = [];
  let problem = '';
  if (!pollsReady()) problem = 'Polls need the site’s Supabase settings (SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel).';
  else {
    try {
      [welcome, polls] = await Promise.all([welcomeStats(days), listPolls()]);
    } catch (err) {
      problem = missingTables(err)
        ? 'The poll tables are not set up yet. Run scripts/supabase-polls.sql once: Supabase dashboard → SQL Editor → New query → paste the file → Run. Until then the welcome pop-up still opens, but its clicks aren’t saved.'
        : `Supabase said: ${err.message}`;
    }
  }
  return (
    <div className="adm-page adm-page-wide">
      <PageHead
        crumbs={[{ label: 'Dashboard', href: '/admin/' }, { label: 'Polls' }]}
        title="Polls"
        text="What visitors tell us: the “Why are you here today?” pop-up for first-time visitors, and the polls you run on articles and pages. No login needed to answer; one answer per visitor."
        actions={
          <Link className="adm-btn adm-btn-primary" href="/admin/polls/new/">
            <AdminIcon name="plus" /> New poll
          </Link>
        }
      />
      {problem ? (
        <div className="adm-msg bad">{problem}</div>
      ) : (
        <>
          <div className="adm-section-head">
            <h2>Why are you here today?</h2>
            <nav className="adm-segments" aria-label="Period">
              {RANGES.map((d) => (
                <Link key={d} href={`/admin/polls/?days=${d}`} className={d === days ? 'on' : ''} aria-current={d === days ? 'true' : undefined}>
                  {d === 365 ? '12 months' : `${d} days`}
                </Link>
              ))}
            </nav>
          </div>
          <section className="adm-stats" aria-label="Welcome pop-up at a glance">
            {[
              ['Saw the pop-up', welcome.shown, 'First-time visitors', 'user'],
              ['Picked an answer', welcome.clicked, `${welcome.clickRate}% of those who saw it`, 'check'],
              ['Closed it', welcome.dismissed, '“Just looking around”, ✕ or Esc', 'logout'],
              ['Top answer', welcome.clicked ? [...welcome.choices].sort((a, b) => b.clicks - a.clicks)[0].label : '–', 'Most picked', 'target'],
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
          <div className="adm-two">
            <div className="adm-card">
              <h2>What they picked</h2>
              <ul className="adm-bars">
                {welcome.choices.map((c) => (
                  <li key={c.id} className={c.id}>
                    <span className="top">
                      <span>
                        {c.label} <span className="adm-hint" style={{ display: 'inline' }}>→ {c.href}</span>
                      </span>
                      <b>
                        {c.clicks} ({c.pct}%)
                      </b>
                    </span>
                    <span className="bar" aria-hidden="true">
                      <i style={{ width: `${c.pct}%` }} />
                    </span>
                  </li>
                ))}
              </ul>
              <p className="adm-hint">Each visitor counted once. Percentages are of the visitors who saw the pop-up. Preview it on any page with ?welcome.</p>
            </div>
            <div className="adm-card">
              <h2>Where it opened</h2>
              {welcome.pages.length ? (
                <ul className="adm-quotes">
                  {welcome.pages.map((p) => (
                    <li key={p.path}>
                      <Link className="adm-link" href={p.path || '/'} target="_blank">
                        {p.path || '/'}
                      </Link>
                      <small>{p.views} views</small>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No views yet in this period.</p>
              )}
            </div>
          </div>

          <div className="adm-section-head">
            <h2>Site polls</h2>
          </div>
          {polls.length === 0 ? (
            <div className="adm-card adm-empty">
              <p>No polls yet. Start one from a template (next article topic, “was this article helpful?”, content people want) or write your own.</p>
              <Link className="adm-btn adm-btn-primary" href="/admin/polls/new/">
                <AdminIcon name="plus" /> New poll
              </Link>
            </div>
          ) : (
            <div className="adm-table-wrap">
              <table className="adm-leads">
                <thead>
                  <tr>
                    <th scope="col">Question</th>
                    <th scope="col">Status</th>
                    <th scope="col">Shows</th>
                    <th scope="col">Answers</th>
                    <th scope="col">Last answer</th>
                  </tr>
                </thead>
                <tbody>
                  {polls.map((p) => (
                    <tr key={p.id}>
                      <td data-label="Question">
                        <Link className="adm-link" href={`/admin/polls/${p.id}/`}>
                          {p.question}
                        </Link>
                      </td>
                      <td data-label="Status">
                        <span className={`adm-chip ${p.active ? 'pub' : 'draft'}`}>{p.active ? 'Live' : 'Off'}</span>
                      </td>
                      <td data-label="Shows">
                        {WHERE[p.placement]}
                        {p.path_prefix ? ` · ${p.path_prefix}` : ''}
                      </td>
                      <td data-label="Answers">{p.responses}</td>
                      <td data-label="Last answer">{day(p.last_answer)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
