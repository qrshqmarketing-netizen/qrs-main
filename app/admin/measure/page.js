import Link from 'next/link';
import { redirect } from 'next/navigation';
import AdminIcon from '@/components/admin/AdminIcons';
import PageHead from '@/components/admin/PageHead';
import { isAdmin } from '@/lib/adminAuth';
import { isMissingTable, listMeasurements } from '@/lib/roofMeasurements';
import { dbConfigured } from '@/lib/supabase';

// /admin/measure/: the team's roof measuring workspace (owner, December 8 2026, "like Nearmap"): the saved measurements, a search, and
// "New measurement" (components/admin/RoofWorkspace.jsx; table in scripts/supabase-roof-measurements.sql).
export const dynamic = 'force-dynamic';

const one = (v) => (Array.isArray(v) ? v[0] : v) || '';
const day = (iso) => (iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/Los_Angeles' }) : '–');
const fmt = (n) => Math.round(n).toLocaleString('en-US');

export default async function MeasurePage({ searchParams }) {
  if (!(await isAdmin())) redirect('/admin/');
  const sp = (await searchParams) || {};
  const q = one(sp.q).slice(0, 80);
  let rows = [];
  let problem = '';
  if (!dbConfigured()) problem = 'Saving needs the site’s Supabase settings (SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel). You can still measure.';
  else {
    try {
      rows = await listMeasurements({ q });
    } catch (err) {
      problem = isMissingTable(err)
        ? 'The measurements table is not set up yet. Run scripts/supabase-roof-measurements.sql once: Supabase dashboard → SQL Editor → New query → paste the file → Run. You can still measure; saving waits for the table.'
        : `Supabase said: ${err.message}`;
    }
  }
  return (
    <div className="adm-page adm-page-wide">
      <PageHead
        crumbs={[{ label: 'Dashboard', href: '/admin/' }, { label: 'Roof measure' }]}
        title="Roof measure"
        text="Measure any roof from Google’s 3D view, aerial picture and height data: outline, sections, edges, parapets, solar, trees, low spots, and your own distances, areas, heights and pitch. Save it and link it to a lead."
        actions={
          <Link className="adm-btn adm-btn-primary" href="/admin/measure/new/">
            <AdminIcon name="plus" /> New measurement
          </Link>
        }
      />
      {problem && <p className="adm-card">{problem}</p>}
      <form className="adm-card rw-find" action="/admin/measure/">
        <label htmlFor="mq">Search</label>
        <input id="mq" name="q" defaultValue={q} placeholder="Name or address" />
        <button className="adm-btn" type="submit"><AdminIcon name="search" /> Search</button>
      </form>
      <section className="adm-card">
        <h2>Saved measurements</h2>
        {rows.length ? (
          <div className="adm-table-wrap">
            <table className="adm-table rm-table-list">
              <thead>
                <tr><th>Roof</th><th>Area</th><th>Squares</th><th>Pitch</th><th>Lead</th><th>Updated</th><th /></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td><Link href={`/admin/measure/${r.id}/`}><b>{r.name || r.address}</b></Link>{r.name ? <small>{r.address}</small> : null}</td>
                    <td>{r.summary?.sqft ? `${fmt(r.summary.sqft)} sq ft` : '–'}</td>
                    <td>{r.summary?.squares ?? '–'}</td>
                    <td>{r.summary?.pitch != null ? `${r.summary.pitch}/12` : '–'}</td>
                    <td>{r.lead_id ? <Link href={`/admin/leads/${r.lead_id}/`}>Open lead</Link> : '–'}</td>
                    <td>{day(r.updated_at)}{r.updated_by ? <small>{r.updated_by}</small> : null}</td>
                    <td><Link className="adm-btn" href={`/admin/measure/${r.id}/`}>Open</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>{q ? 'No saved measurement matches that search.' : 'Nothing saved yet. Start with “New measurement”.'}</p>
        )}
      </section>
    </div>
  );
}
