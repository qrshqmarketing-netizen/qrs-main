import Image from 'next/image';
import Link from 'next/link';
import RoofIcon from '@/components/ui/RoofIcon';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { cityPath, regionPath } from '@/data/locations';
import { NEAR_PLACES } from '@/data/nearYou';
import { RESIDENTIAL_SECTIONS as S } from '@/data/pages/residentialSections';
import { BUSINESS, OFFICES, PHONE, TEL } from '@/data/site';
import { miles } from '@/lib/geo';
import './Residential.css';

// The Residential Roofing page's own sections (owner, December 23 2026): words in data/pages/residentialSections.js and residential.js.
// The four with a 3D scene have their own files: RoofPlanner, RoofTypes, RoofSigns, RoofAnswers.
const Head = ({ s, id }) => (
  <>
    {s.label && <p className="st-label">{s.label}</p>}
    <h2 id={id}>{s.heading}</h2>
    {s.text && <p className="rs-sub">{s.text}</p>}
  </>
);

export function RsOverview({ overview }) {
  const o = S.overview;
  return (
    <section className="ha rs" aria-labelledby="rs-overview">
      <div className="container rs-split">
        <div>
          <Head s={{ heading: overview.heading }} id="rs-overview" />
          {overview.paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
        </div>
        <figure className="rs-figure">
          <div className="rs-photo"><Image src={o.image} alt={o.alt} fill sizes="(min-width: 901px) 560px, 100vw" /></div>
          <figcaption>{o.caption} <SiteLink href={o.link.href}>{o.link.label}</SiteLink></figcaption>
        </figure>
      </div>
    </section>
  );
}

// Every service by roof type (rows from data/pages/residential.js, their ids kept for links to them)
export function RsServices({ finder }) {
  const cols = S.services.columns;
  const find = (row, col) => row.links.find((l) => l.label === col || (row.id === 'lift-and-relay' && col === 'Tile'));
  return (
    <section className="ha rs rs-gray" aria-labelledby="rs-services">
      <div className="container">
        <Head s={{ label: S.services.label, heading: finder.heading, text: finder.intro }} id="rs-services" />
        <table className="rs-table rs-services" role="table">
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Service</th>{cols.map((c) => <th role="columnheader" scope="col" key={c}>{c}</th>)}</tr></thead>
          <tbody role="rowgroup">
            {finder.rows.map((r) => {
              const all = r.links.length === 1 && r.id !== 'lift-and-relay' ? r.links[0] : null;
              return (
                <tr role="row" id={r.id} key={r.id}>
                  <th role="rowheader" scope="row"><RoofIcon href={r.links[0].href.split('#')[0]} /><span><b>{r.title}</b><small>{r.text}</small></span></th>
                  {all ? (
                    <td role="cell" colSpan={3}><SiteLink href={all.href}>{all.label}</SiteLink></td>
                  ) : (
                    cols.map((c) => {
                      const l = find(r, c);
                      return <td role="cell" className={l ? undefined : 'is-none'} key={c}>{l ? <SiteLink href={l.href} aria-label={`${r.title}: ${c}`}>{l.label.startsWith('Tile lift') ? 'Tile' : c}</SiteLink> : <span aria-hidden="true">–</span>}</td>;
                    })
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function RsChoose() {
  const s = S.choose;
  const fill = (t) => t.replace('{license}', BUSINESS.license).replace('{since}', BUSINESS.licenseSince.slice(0, 4));
  return (
    <section className="ha rs" aria-labelledby="rs-choose">
      <div className="container rs-choose">
        <div><Head s={s} id="rs-choose" /></div>
        <dl>{s.rows.map((r) => <div key={r.q}><dt>{r.q}</dt><dd><Rich text={fill(r.a)} /></dd></div>)}</dl>
      </div>
    </section>
  );
}

// Each office with the city pages around it (within 20 miles, closest first)
// `areas`: another page's label and heading (the Commercial page); children: that page's own text above the offices
export function RsAreas({ areas, children }) {
  const s = areas || S.areas;
  return (
    <section className="ha rs rs-areas" aria-labelledby="rs-areas">
      <div className="container">
        <Head s={{ ...s, text: `Our crews work from ${OFFICES.length} offices, each with its own number.` }} id="rs-areas" />
        {children}
        <ul role="list">
          {OFFICES.map((o) => {
            const here = [o.geo.latitude, o.geo.longitude];
            const near = NEAR_PLACES.map((p) => ({ ...p, d: miles(here, [p.lat, p.lng]) })).filter((p) => p.d < 20 && p.slug !== o.citySlug).sort((a, b) => a.d - b.d).slice(0, 5);
            return (
              <li key={o.name}>
                <h3><Link href={cityPath(o.citySlug)}>{NEAR_PLACES.find((p) => p.slug === o.citySlug).city}</Link></h3>
                <a className="rs-tel" href={o.tel || TEL}>{o.phone || PHONE}</a>
                <p>{near.length ? near.map((p, i) => <span key={p.slug}>{i > 0 && ', '}<Link href={p.path}>{p.city}</Link></span>) : <Link href={regionPath('santa-clara-county')}>Santa Clara County</Link>}</p>
              </li>
            );
          })}
        </ul>
        <SiteLink className="hs-link" href="/service-areas/">All service areas</SiteLink>
      </div>
    </section>
  );
}
