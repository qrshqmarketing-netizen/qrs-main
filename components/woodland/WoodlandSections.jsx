import Image from 'next/image';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ALL_PLACES } from '@/data/locations';
import { WH } from '@/data/pages/woodlandHills';

// The Woodland Hills page's own sections (owner, December 23 2026): words in data/pages/woodlandHills.js, the intro paragraphs in data/locationPages.js.
const Head = ({ s, id }) => (
  <>
    <p className="st-label">{s.label}</p>
    <h2 id={id}>{s.heading}</h2>
    {s.text && <p className="rs-sub">{s.text}</p>}
  </>
);

export function WhOverview({ heading, paragraphs, neighborhoods }) {
  const o = WH.overview;
  return (
    <section className="ha rs" aria-labelledby="wh-overview">
      <div className="container rs-split">
        <div>
          <h2 id="wh-overview">{heading}</h2>
          {paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
          <p className="wh-places"><b>{o.areas}</b> {neighborhoods.join(', ')}.</p>
        </div>
        <figure className="rs-figure">
          <div className="rs-photo"><Image src={o.image} alt={o.alt} fill sizes="(min-width: 901px) 560px, 100vw" /></div>
          <figcaption>{o.caption} <SiteLink href={o.link.href}>{o.link.label}</SiteLink></figcaption>
        </figure>
      </div>
    </section>
  );
}

export function WhRoofs({ text }) {
  const s = WH.roofs;
  return (
    <section className="ha rs" id="roof-types" aria-labelledby="wh-roofs">
      <div className="container">
        <Head s={s} id="wh-roofs" />
        <p className="rs-sub"><Rich text={text} /></p>
        <table className="rs-table rs-types" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <td role="cell" />
              {s.columns.map((c) => <th role="columnheader" scope="col" key={c.title}><SiteLink href={c.href} aria-label={c.label}>{c.title}</SiteLink></th>)}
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

const milesFrom = (geo, slug) => {
  const p = ALL_PLACES.find((x) => x.slug === slug);
  const rad = Math.PI / 180;
  const x = (p.lng - geo.longitude) * Math.cos(geo.latitude * rad);
  const miles = Math.round(Math.hypot(p.lat - geo.latitude, x) * 69);
  return `About ${miles} ${miles === 1 ? 'mile' : 'miles'}`;
};

export function WhPermits({ office, text }) {
  const s = WH.permits;
  return (
    <section className="ha rs rs-gray" id="permits" aria-labelledby="wh-permits">
      <div className="container">
        <Head s={s} id="wh-permits" />
        <table className="rs-table wh-permits" role="table">
          <thead role="rowgroup"><tr role="row">{s.head.map((h) => <th role="columnheader" scope="col" key={h}>{h}</th>)}</tr></thead>
          <tbody role="rowgroup">
            {s.rows.map((r) => (
              <tr role="row" key={r.place}>
                <th role="rowheader" scope="row">{r.place}</th>
                <td role="cell">{r.here || milesFrom(office.geo, r.slug)}</td>
                <td role="cell">{r.permit}</td>
                <td role="cell">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="wh-miles">{s.miles}</p>
        <div className="wh-permit-words">
          {text.map((p) => <p key={p}><Rich text={p} /></p>)}
          <SiteLink className="rs-text-link" href={s.link.href}>{s.link.label}</SiteLink>
        </div>
      </div>
    </section>
  );
}

export function WhReady() {
  const s = WH.ready;
  return (
    <section className="ha rs" id="before-we-visit" aria-labelledby="wh-ready">
      <div className="container wh-ready">
        <div className="rs-photo"><Image src={s.image} alt={s.alt} fill sizes="(min-width: 901px) 460px, 100vw" /></div>
        <div>
          <Head s={s} id="wh-ready" />
          <div className="wh-lists">
            {s.lists.map((l) => <div key={l.title}><h3>{l.title}</h3><ul role="list">{l.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
          </div>
          <p className="wh-after">{s.after}</p>
        </div>
      </div>
    </section>
  );
}
