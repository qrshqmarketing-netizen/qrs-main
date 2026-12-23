import Image from 'next/image';
import SiteLink from '@/components/ui/SiteLink';
import { TILE_REPAIR as D } from '@/data/pages/tileRepair';
import { unmark } from '@/lib/richText';

// The Tile Roof Repair page's own sections (owner, December 24 2026): words in data/pages/tileRepair.js, the overview from the page's story
// (data/services/tile.js).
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
    <figcaption>{s.caption} <SiteLink href={s.link.href}>{s.link.label}</SiteLink></figcaption>
  </figure>
);

export function TpOverview({ story }) {
  return (
    <section className="ha rs" aria-labelledby="tp-overview">
      <div className="container rs-split">
        <div>
          <p className="st-label">{story.label}</p>
          <h2 id="tp-overview">{unmark(story.lead)}</h2>
          <p>{story.text}</p>
          <p>{D.overview.check}</p>
          <ul className="tp-check" role="list">{story.principles[0].bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
        <Figure s={D.overview} />
      </div>
    </section>
  );
}

// Each tile shape seen from its lower edge, three across
const SHAPES = {
  barrel: <><path className="tp-pan" d="M44 58A26 26 0 0 0 96 58M124 58A26 26 0 0 0 176 58" /><path className="tp-cap" d="M4 66A28 28 0 0 1 60 66M80 66A28 28 0 0 1 140 66M160 66A28 28 0 0 1 216 66" /></>,
  s: <path className="tp-cap" d="M4 58Q18 24 40 48T76 58Q90 24 112 48T148 58Q162 24 184 48T216 60" />,
  flat: <path className="tp-cap" d="M6 60H72M78 60H144M150 60H216" />,
};
export function TpMatch() {
  const s = D.match;
  return (
    <section className="ha rs" id="match" aria-labelledby="tp-match">
      <div className="container">
        <Head s={s} id="tp-match" />
        <ul className="tp-shapes" role="list">
          {s.shapes.map((t) => <li key={t.id}><svg viewBox="0 0 220 96" aria-hidden="true">{SHAPES[t.id]}</svg><h3>{t.title}</h3><p>{t.text}</p></li>)}
        </ul>
        <div className="tp-two">
          <div>
            <svg className="tp-edges" viewBox="0 0 240 84" aria-hidden="true">
              <path className="tp-clay" d="M6 14H112V44L98 52L104 62L86 70H6Z" /><path className="tp-conc" d="M128 14H234V44L220 52L226 62L208 70H128Z" /><path className="tp-skin" d="M128 14H234V24H128Z" />
              <path className="tp-sand" d="M140 36h.1M156 50h.1M170 34h.1M184 56h.1M200 40h.1M148 62h.1M212 32h.1M192 46h.1M164 62h.1" />
            </svg>
            <h3>{s.clay.title}</h3><p>{s.clay.text}</p>
            <SiteLink className="rs-text-link" href={s.clay.link.href}>{s.clay.link.label}</SiteLink>
          </div>
          <div>
            <h3>{s.waysTitle}</h3>
            <ul className="tp-check is-one" role="list">{s.ways.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TpSteps() {
  const s = D.steps;
  return (
    <section className="ha rs" id="how" aria-labelledby="tp-how">
      <div className="container">
        <Head s={s} id="tp-how" />
        <ol className="tp-steps" role="list">{s.list.map((i) => <li key={i.title}><h3>{i.title}</h3><p>{i.text}</p></li>)}</ol>
      </div>
    </section>
  );
}

export function TpJoin() {
  const s = D.join;
  return (
    <section className="ha rs rs-gray" id="tile-meets-flat" aria-labelledby="tp-join">
      <div className="container rs-split">
        <div><Head s={s} id="tp-join" /><SiteLink className="rs-text-link" href={s.more.href}>{s.more.label}</SiteLink></div>
        <Figure s={s} />
      </div>
    </section>
  );
}

export function TpChoose() {
  const s = D.choose;
  return (
    <section className="ha rs" id="which" aria-labelledby="tp-choose">
      <div className="container">
        <Head s={s} id="tp-choose" />
        <ol className="tp-sizes" role="list">
          {s.options.map((o) => (
            <li className={o.here ? 'is-here' : undefined} key={o.title}>
              <h3>{o.title}</h3><p>{o.when}</p><p><b>{o.keep}</b></p>
              <SiteLink className="rs-text-link" href={o.link.href}>{o.link.label}</SiteLink>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
