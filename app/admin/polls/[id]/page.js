import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import AdminIcon from '@/components/admin/AdminIcons';
import PageHead from '@/components/admin/PageHead';
import PollEditor from '@/components/admin/PollEditor';
import { isAdmin } from '@/lib/adminAuth';
import { getPoll, missingTables, pollResults } from '@/lib/polls';

// /admin/polls/<id>/: one poll's answers (bars, the "Something else?" words, the pages it was answered on) and its editor
export const dynamic = 'force-dynamic';

const when = (iso) => new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' });

export default async function PollPage({ params }) {
  if (!(await isAdmin())) redirect('/admin/');
  const { id } = await params;
  let poll, results;
  try {
    poll = await getPoll(id);
    if (poll) results = await pollResults(poll);
  } catch (err) {
    return (
      <div className="adm-page">
        <div className="adm-msg bad">{missingTables(err) ? 'The poll tables are not set up yet: run scripts/supabase-polls.sql in the Supabase SQL Editor.' : `Supabase said: ${err.message}`}</div>
      </div>
    );
  }
  if (!poll) notFound();
  return (
    <div className="adm-page adm-page-wide">
      <PageHead
        crumbs={[{ label: 'Dashboard', href: '/admin/' }, { label: 'Polls', href: '/admin/polls/' }, { label: 'Poll' }]}
        title={poll.question}
        text={`${poll.active ? 'Live' : 'Off'} · ${results.total} answer${results.total === 1 ? '' : 's'}${poll.multiple ? ' · more than one answer allowed, so the percentages can add up to more than 100' : ''}`}
        actions={
          results.total > 0 ? (
            <a className="adm-btn" href={`/api/admin/polls/export/?id=${poll.id}`}>
              <AdminIcon name="list" /> Export answers (CSV)
            </a>
          ) : null
        }
      />
      <div className="adm-two">
        <div>
          <div className="adm-card">
            <h2>Answers</h2>
            <ul className="adm-bars">
              {results.options.map((o) => (
                <li key={o.id}>
                  <span className="top">
                    <span>{o.label}</span>
                    <b>
                      {o.answers} ({o.pct}%)
                    </b>
                  </span>
                  <span className="bar" aria-hidden="true">
                    <i style={{ width: `${o.pct}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {poll.allow_other && (
            <div className="adm-card">
              <h2>In their own words</h2>
              {results.other.length ? (
                <ul className="adm-quotes">
                  {results.other.map((o, i) => (
                    <li key={i}>
                      “{o.text}”
                      <small>
                        {when(o.at)}
                        {o.path ? ` · ${o.path}` : ''}
                      </small>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Nothing written in the “Something else?” box yet.</p>
              )}
            </div>
          )}
          {results.pages.length > 0 && (
            <div className="adm-card">
              <h2>Answered on</h2>
              <ul className="adm-quotes">
                {results.pages.map((p) => (
                  <li key={p.path}>
                    <Link className="adm-link" href={p.path || '/'} target="_blank">
                      {p.path || '–'}
                    </Link>
                    <small>{p.answers} answers</small>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <PollEditor poll={poll} hasAnswers={results.total > 0} />
      </div>
    </div>
  );
}
