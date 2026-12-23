import Image from 'next/image';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { FLAT_REPLACEMENT as D } from '@/data/pages/flatReplacement';
import { unmark } from '@/lib/richText';

// The Flat Roof Replacement page's own sections (owner, December 24 2026): words in data/pages/flatReplacement.js, the overview from the page's story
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
    <figcaption>{s.caption} <SiteLink href={s.link.href}>{s.link.label}</SiteLink></figcaption>
  </figure>
);
const Links = ({ links }) => <p className="fn-links">{links.map((l) => <SiteLink className="rs-text-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>;

export function FnOverview({ story }) {
  const o = D.overview;
  return (
    <section className="ha rs" aria-labelledby="fn-overview">
      <div className="container rs-split">
        <div>
          <p className="st-label">{story.label}</p>
          <h2 id="fn-overview">{unmark(story.lead)}</h2>
          <p>{story.text}</p>
          <h3>{o.signsTitle}</h3>
          <ul className="fn-signs" role="list">{o.signs.map((b) => <li key={b}>{b}</li>)}</ul>
          <Links links={o.links} />
        </div>
        <Figure s={o} />
      </div>
    </section>
  );
}

const Cut = ({ good }) => (
  <svg viewBox="0 0 320 112" aria-hidden="true">
    <path className="fk-wood" d="M0 84H320V104H0Z" />
    {good ? (
      <><path className="fk-fresh" d="M150 84H216V104H150Z" /><path className="fk-coat" d="M0 74H320" /></>
    ) : (
      <><path className="fk-rot" d="M150 84H216V104H150Z" /><path className="fk-old" d="M0 74H140Q180 66 224 74H320M0 60H130Q178 48 230 60H320" /><path className="fk-damp" d="M148 76H220M156 66H212" /><path className="fk-coat" d="M0 46H124Q178 32 236 46H320" /></>
    )}
  </svg>
);
export function FnOver() {
  const s = D.over;
  return (
    <section className="ha rs" id="tear-off" aria-labelledby="fn-over">
      <div className="container">
        <Head s={s} id="fn-over" />
        <div className="fn-over">
          {[s.bad, s.good].map((o) => (
            <div className={o === s.good ? 'is-good' : undefined} key={o.title}>
              <Cut good={o === s.good} />
              <h3>{o.title}</h3>
              <ul role="list">{o.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="fn-strong"><Rich text={s.note} /></p>
      </div>
    </section>
  );
}

export function FnDetails() {
  const s = D.details;
  return (
    <section className="ha rs rs-gray" id="details" aria-labelledby="fn-details">
      <div className="container">
        <Head s={s} id="fn-details" />
        <ul className="fn-details" role="list">
          {s.items.map((i) => (
            <li key={i.title}>
              <div className="rs-photo"><Image src={i.image} alt={i.alt} fill sizes="(min-width: 761px) 33vw, 100vw" /></div>
              <h3>{i.title}</h3><p>{i.text}</p>
              <SiteLink className="rs-text-link" href={i.href}>{s.link}</SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FnSurface() {
  const s = D.surface;
  return (
    <section className="ha rs" id="surface" aria-labelledby="fn-surface">
      <div className="container rs-split">
        <Figure s={s} />
        <div><Head s={s} id="fn-surface" /><p>{s.rule}</p><Links links={s.more} /></div>
      </div>
    </section>
  );
}

export function FnPrice() {
  const s = D.price;
  return (
    <section className="ha rs rs-gray" id="price" aria-labelledby="fn-price">
      <div className="container">
        <Head s={s} id="fn-price" />
        <ul className="fn-price" role="list">{s.items.map((i) => <li key={i.title}><h3>{i.title}</h3><p>{i.text}</p></li>)}</ul>
        <p className="fn-strong">{s.warranty}</p>
        <Links links={s.links} />
      </div>
    </section>
  );
}
