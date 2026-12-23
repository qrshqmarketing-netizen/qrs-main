import Image from 'next/image';
import SiteLink from '@/components/ui/SiteLink';
import { FLAT_REPAIR as D } from '@/data/pages/flatRepair';
import { unmark } from '@/lib/richText';

// The Flat Roof Repair page's own sections (owner, December 24 2026): words in data/pages/flatRepair.js, the overview from the page's story
// (data/services/flat.js).
const Head = ({ s, id }) => (
  <>
    <p className="st-label">{s.label}</p>
    <h2 id={id}>{s.heading}</h2>
    {s.text && <p className="rs-sub">{s.text}</p>}
  </>
);
const Figure = ({ s }) => (
  <figure className="rs-figure">
    <div className="rs-photo"><Image src={s.image} alt={s.alt} fill sizes="(min-width: 901px) 560px, 100vw" /></div>
    <figcaption>{s.caption} {s.link && <SiteLink href={s.link.href}>{s.link.label}</SiteLink>}</figcaption>
  </figure>
);

export function FrOverview({ story }) {
  return (
    <section className="ha rs" aria-labelledby="fr-overview">
      <div className="container rs-split">
        <div>
          <p className="st-label">{story.label}</p>
          <h2 id="fr-overview">{unmark(story.lead)}</h2>
          <p>{story.text}</p>
          <p>{D.overview.check}</p>
          <ul className="fr-check" role="list">{story.principles[0].bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
        <Figure s={D.overview} />
      </div>
    </section>
  );
}

// The roof cut through, one trouble each: deck, then the roofing sheet in ink, the trouble in gold
const FLAWS = {
  blister: <><path className="fw-sheet" d="M0 74H62Q100 26 140 74H220" /><path className="fw-air" d="M66 74Q100 36 136 74Z" /></>,
  seam: <><path className="fw-sheet" d="M0 74H128" /><path className="fw-bad" d="M88 60Q108 64 124 62H220" /><path className="fw-in" d="M58 44Q74 58 92 68" /></>,
  split: <><path className="fw-sheet" d="M0 74H94M126 74H220" /><path className="fw-in" d="M110 34V78" /></>,
  edge: <><path className="fw-wall" d="M156 8H190V84H156Z" /><path className="fw-sheet" d="M0 74H140" /><path className="fw-bad" d="M118 72H140Q146 46 128 22" /><path className="fw-in" d="M150 18V66" /></>,
};
export function FrFlaws() {
  const s = D.flaws;
  return (
    <section className="ha rs rs-gray" id="problems" aria-labelledby="fr-flaws">
      <div className="container">
        <Head s={s} id="fr-flaws" />
        <ul className="fr-flaws" role="list">
          {s.list.map((f) => (
            <li key={f.id}>
              <svg viewBox="0 0 220 104" aria-hidden="true"><path className="fw-deck" d="M0 80H220V96H0Z" />{FLAWS[f.id]}</svg>
              <div>
                <h3>{f.title}</h3><p>{f.text}</p>
                <dl>
                  {f.wait && <div><dt>{s.wait}</dt><dd>{f.wait}</dd></div>}
                  <div className="is-fix"><dt>{s.fix}</dt><dd>{f.fix}</dd></div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FrWall() {
  const s = D.wall;
  return (
    <section className="ha rs" id="roof-or-wall" aria-labelledby="fr-wall">
      <div className="container rs-split">
        <Figure s={s} />
        <div>
          <Head s={s} id="fr-wall" />
          <ol className="fr-wall" role="list">{s.points.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}</ol>
        </div>
      </div>
    </section>
  );
}

export function FrBackfire() {
  const s = D.backfire;
  return (
    <section className="ha rs rs-gray" id="quick-fixes" aria-labelledby="fr-back">
      <div className="container">
        <Head s={s} id="fr-back" />
        <ul className="fr-back" role="list">
          {s.list.map((i) => (
            <li key={i.no}>
              <div><h3><s aria-hidden="true">{i.no}</s><span className="sr-only">{s.not}: {i.no}</span></h3><p>{i.why}</p></div>
              <p><b>{s.instead}</b>{i.yes}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FrSmall() {
  const s = D.small;
  return (
    <section className="ha rs" id="small-flat-roofs" aria-labelledby="fr-small">
      <div className="container rs-split">
        <div><Head s={s} id="fr-small" /><SiteLink className="rs-text-link" href={s.more.href}>{s.more.label}</SiteLink></div>
        <Figure s={s} />
      </div>
    </section>
  );
}

export function FrChoose() {
  const s = D.choose;
  return (
    <section className="ha rs" id="which" aria-labelledby="fr-choose">
      <div className="container">
        <Head s={s} id="fr-choose" />
        <ol className="fr-rows" role="list" aria-label={s.head.join(', ')}>
          {s.rows.map(([find, suggest, link], i) => (
            <li key={find}>
              <svg viewBox="0 0 96 56" aria-hidden="true"><path className="fr-r" d="M3 3H93V53H3Z" /><path className="fr-w" d={['M40 22H54V34H40Z', 'M14 12H24V20H14ZM60 34H70V42H60ZM44 10H52V17H44Z', 'M10 32H34V46H10ZM42 10H58V24H42ZM66 26H86V46H66Z', 'M3 3H93V53H3Z'][i]} /></svg>
              <h3>{find}</h3><p>{suggest}</p>
              <SiteLink className="rs-text-link" href={link.href}>{link.label}</SiteLink>
            </li>
          ))}
        </ol>
        <p className="rs-more">{s.more} {s.links.map((l) => <SiteLink className="hs-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
      </div>
    </section>
  );
}
