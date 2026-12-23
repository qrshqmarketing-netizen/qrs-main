import Image from 'next/image';
import Link from 'next/link';
import RoofIcon from '@/components/ui/RoofIcon';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { PhoneIcon } from '@/components/ui/icons';
import { cityPath, regionPath } from '@/data/locations';
import { NEAR_PLACES } from '@/data/nearYou';
import { RESIDENTIAL_SECTIONS as S } from '@/data/pages/residentialSections';
import { BUSINESS, OFFICES, PHONE, TEL } from '@/data/site';
import { miles } from '@/lib/geo';
import './Residential.css';

// The Residential Roofing page's own sections (owner, December 23 2026): words in data/pages/residentialSections.js and residential.js, drawings here.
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

// A slice through each kind of roof; .rs-key (gold) is the part that usually wears first
const COURSES = [0, 1, 2, 3, 4, 5];
const Slice = ({ id }) => (
  <svg className="rs-slice" viewBox="0 0 260 140" aria-hidden="true">
    {id === 'flat' ? (
      <>
        <path className="rs-wood" d="M26 78L214 88V100L26 90Z" />
        <path className="rs-sheet" d="M26 70L214 80V88L26 78Z" />
        <path className="rs-fill" d="M8 30H26V110H8ZM5 22H29V30H5Z" />
        <path className="rs-key" d="M26 44V69L214 79M84 72L92 67M142 75L150 70" />
        <path className="rs-line" d="M214 78H226V112M240 78H252M240 78V112M212 78H254" />
        <path className="rs-drop" d="M233 88V102" />
      </>
    ) : (
      <g transform="rotate(-14 130 80)">
        <path className="rs-wood" d="M6 88H254V100H6Z" />
        <path className={id === 'tile' ? 'rs-key' : 'rs-line'} d="M6 84H254" />
        {id === 'tile'
          ? COURSES.map((i) => (
              <g key={i}><path className="rs-fill" d={`M${10 + i * 40} 78h7v6h-7Z`} /><path className="rs-tile" d={`M${4 + i * 40} 76Q${26 + i * 40} 50 ${52 + i * 40} 66L${52 + i * 40} 72Q${28 + i * 40} 58 ${8 + i * 40} 80Z`} /></g>
            ))
          : COURSES.map((i) => (
              <g key={i}><path className="rs-tab" d={`M${4 + i * 40} 80L${66 + i * 40 > 254 ? 254 : 66 + i * 40} 72V77L${4 + i * 40} 85Z`} /><path className="rs-key" d={`M${4 + i * 40} 79L${40 + i * 40} 74.4`} /></g>
            ))}
      </g>
    )}
  </svg>
);

export function RsTypes() {
  const s = S.types;
  return (
    <section className="ha rs rs-gray" id="roof-types" aria-labelledby="rs-types">
      <div className="container">
        <Head s={s} id="rs-types" />
        <table className="rs-table rs-types" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <td role="cell" />
              {s.columns.map((c) => (
                <th role="columnheader" scope="col" key={c.id}><Slice id={c.id} /><SiteLink href={c.href} aria-label={c.link}>{c.title}</SiteLink></th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {s.rows.map((r) => (
              <tr role="row" key={r.name}>
                <th role="rowheader" scope="row">{r.name}</th>
                {r.cells.map((c, i) => <td role="cell" key={c}><b aria-hidden="true">{s.columns[i].title}</b><span><Rich text={c} /></span></td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="rs-more">{s.more} {s.links.map((l) => <SiteLink className="hs-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
      </div>
    </section>
  );
}

// The house cut open, with the four spots numbered like the list beside it
const Spot = ({ n, x, y }) => <g className="rs-spot" transform={`translate(${x} ${y})`}><circle r="17" /><text y="6">{n}</text></g>;
export function RsSigns() {
  const s = S.signs;
  return (
    <section className="ha rs" aria-labelledby="rs-signs">
      <div className="container rs-split rs-walk">
        <div>
          <Head s={s} id="rs-signs" />
          <svg className="rs-house" viewBox="0 0 560 400" aria-hidden="true">
            <path className="rs-line" d="M8 372H552" />
            <path className="rs-fill" d="M120 190H452V372H120Z" />
            <path className="rs-room" d="M136 212H280V356H136ZM296 212H436V356H296Z" />
            <path className="rs-attic" d="M112 182L286 66L460 182Z" />
            <path className="rs-line" d="M286 66V182M200 124V182M372 124V182M112 182H460" />
            <path className="rs-tab" d="M88 192L286 58L484 192L476 204L286 76L96 204Z" />
            <path className="rs-line" d="M130 164L142 176M172 136L184 148M214 107L226 119M256 79L268 91M442 164L430 176M400 136L388 148M358 107L346 119M316 79L304 91" />
            <path className="rs-drop" d="M330 110L318 146L300 182" />
            <path className="rs-stain" d="M312 212q14 22 34 20t40-20Z" />
            <path className="rs-line" d="M88 192V206H100M94 206V352L74 364" />
            <path className="rs-dots" d="M52 366h.1M60 369h.1M66 364h.1M44 370h.1M72 370h.1M36 367h.1" />
            <path className="rs-line" d="M160 356V316H216V356M160 330H216M330 356V300H400V356M176 240H232V284H176ZM204 240V284" />
            <path className="rs-line" d="M518 372V338M518 338L506 352M518 338L530 350M518 372L508 372M518 372L528 372" /><circle className="rs-line" cx="518" cy="326" r="10" />
            <path className="rs-key rs-sight" d="M508 320L404 134" />
            <Spot n="1" x="518" y="286" /><Spot n="2" x="34" y="332" /><Spot n="3" x="360" y="256" /><Spot n="4" x="250" y="152" />
          </svg>
        </div>
        <ol className="rs-spots" role="list">
          {s.items.map((it, i) => (
            <li key={it.title}>
              <span aria-hidden="true">{i + 1}</span>
              <div><h3>{it.title}</h3><p>{it.text}</p><SiteLink className="rs-text-link" href={it.href}>{it.link}</SiteLink></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function RsAnswers() {
  const s = S.answers;
  return (
    <section className="ha rs rs-answers own-band" aria-labelledby="rs-answers">
      <Image src="/images/roofscan-360-roofer-tablet-chimney-flashing-v2.webp" alt="" fill sizes="100vw" />
      <div className="container rs-split">
        <div>
          <Head s={s} id="rs-answers" />
          <div className="ha-actions">
            <SiteLink className="hs-btn" href="#roof-check">Free Estimate</SiteLink>
            <a className="ha-call" href={TEL}><PhoneIcon /> Call {PHONE}</a>
          </div>
        </div>
        <div className="rs-sheet">
          <p className="rs-sheet-top"><b>{s.sheet}</b><span>{BUSINESS.name}</span></p>
          <ul role="list">
            {s.items.map((it) => (
              <li key={it.title}><h3>{it.title}</h3><p>{it.text}</p><SiteLink className="rs-text-link" href={it.href}>{it.link}</SiteLink></li>
            ))}
          </ul>
        </div>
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
