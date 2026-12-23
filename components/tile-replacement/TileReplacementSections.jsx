import Image from 'next/image';
import SiteLink from '@/components/ui/SiteLink';
import { TILE_REPLACEMENT as D } from '@/data/pages/tileReplacement';
import { unmark } from '@/lib/richText';

// The Tile Roof Replacement page's own sections (owner, December 24 2026): words in data/pages/tileReplacement.js, the overview from the page's story
// (data/services/tile.js).
const Head = ({ s, id }) => (
  <>
    <p className="st-label">{s.label}</p>
    <h2 id={id}>{s.heading}</h2>
    {s.text && <p className="rs-sub">{s.text}</p>}
  </>
);
const Links = ({ links }) => <p className="tn-links">{links.map((l) => <SiteLink className="rs-text-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>;
const Figure = ({ p }) => (
  <figure className="rs-figure">
    <div className="rs-photo"><Image src={p.image} alt={p.alt} fill sizes="(min-width: 761px) 50vw, 100vw" /></div>
    <figcaption>{p.caption}</figcaption>
  </figure>
);

export function TnOverview({ story }) {
  const o = D.overview;
  return (
    <section className="ha rs" aria-labelledby="tn-overview">
      <div className="container rs-split">
        <div>
          <p className="st-label">{story.label}</p>
          <h2 id="tn-overview">{unmark(story.lead)}</h2>
          <p>{story.text}</p>
          <h3>{o.signsTitle}</h3>
          <ul className="tn-list" role="list">{o.signs.map((b) => <li key={b}>{b}</li>)}</ul>
          <Links links={o.links} />
        </div>
        <Figure p={o} />
      </div>
    </section>
  );
}

export function TnKeep() {
  const s = D.keep;
  return (
    <section className="ha rs rs-gray" id="relay-or-replace" aria-labelledby="tn-keep">
      <div className="container">
        <Head s={s} id="tn-keep" />
        <table className="tn-table">
          <thead><tr>{s.head.map((h, i) => (h ? <th scope="col" key={h}>{h}</th> : <td key={i} />))}</tr></thead>
          <tbody>{s.rows.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
        <Links links={s.links} />
      </div>
    </section>
  );
}

export function TnJob() {
  const s = D.job;
  return (
    <section className="ha rs rs-gray" id="real-job" aria-labelledby="tn-job">
      <div className="container">
        <Head s={s} id="tn-job" />
        <div className="tn-pair"><Figure p={s.during} /><Figure p={s.after} /></div>
        <h3>{s.partsTitle}</h3>
        <ol className="tn-parts" role="list">{s.parts.map((p) => <li key={p}>{p}</li>)}</ol>
        <Links links={[s.link]} />
      </div>
    </section>
  );
}

export function TnAsk() {
  const s = D.ask;
  return (
    <section className="ha rs" id="ask" aria-labelledby="tn-ask">
      <div className="container">
        <Head s={s} id="tn-ask" />
        <ul className="tn-ask" role="list">{s.items.map((i) => <li key={i.q}><h3>{i.q}</h3><p>{i.a}</p></li>)}</ul>
        <p className="tn-strong">{s.warranty}</p>
        <Links links={s.links} />
      </div>
    </section>
  );
}
