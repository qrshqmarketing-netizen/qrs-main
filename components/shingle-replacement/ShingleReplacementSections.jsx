import Image from 'next/image';
import SiteLink from '@/components/ui/SiteLink';
import { SHINGLE_REPLACEMENT as D } from '@/data/pages/shingleReplacement';
import { unmark } from '@/lib/richText';

// The Shingle Roof Replacement page's own sections (owner, December 24 2026): words in data/pages/shingleReplacement.js, the overview from the page's
// story (data/services/shingle.js).
const Head = ({ s, id }) => (
  <>
    <p className="st-label">{s.label}</p>
    <h2 id={id}>{s.heading}</h2>
    {s.text && <p className="rs-sub">{s.text}</p>}
  </>
);
const Links = ({ links }) => <p className="sx-links">{links.map((l) => <SiteLink className="rs-text-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>;

export function SxOverview({ story }) {
  const o = D.overview;
  return (
    <section className="ha rs" aria-labelledby="sx-overview">
      <div className="container rs-split">
        <div>
          <p className="st-label">{story.label}</p>
          <h2 id="sx-overview">{unmark(story.lead)}</h2>
          <p>{story.text}</p>
          <h3>{o.signsTitle}</h3>
          <ul className="sx-signs" role="list">{o.signs.map((b) => <li key={b}>{b}</li>)}</ul>
          <Links links={o.links} />
        </div>
        <figure className="rs-figure">
          <div className="rs-photo"><Image src={o.image} alt={o.alt} fill sizes="(min-width: 901px) 560px, 100vw" /></div>
          <figcaption>{o.caption} <SiteLink href={o.link.href}>{o.link.label}</SiteLink></figcaption>
        </figure>
      </div>
    </section>
  );
}

export function SxHidden() {
  const s = D.hidden;
  return (
    <section className="ha rs" id="under-the-shingles" aria-labelledby="sx-hidden">
      <div className="container">
        <Head s={s} id="sx-hidden" />
        <ol className="sx-hidden" role="list">
          {s.items.map((i) => (
            <li key={i.title}>
              <div className="rs-photo"><Image src={i.image} alt={i.alt} fill sizes="(min-width: 761px) 33vw, 100vw" /></div>
              <h3>{i.title}</h3><p>{i.text}</p>
            </li>
          ))}
        </ol>
        <p className="sx-ours">{s.allowance}</p>
        <SiteLink className="rs-text-link" href={s.link.href}>{s.link.label}</SiteLink>
      </div>
    </section>
  );
}

// Three rows of each kind: even tabs, or random widths with a second layer that casts a shadow
const ROW = [8, 40, 72];
const KINDS = {
  tab: <path className="sy-tab" d={ROW.flatMap((y, r) => Array.from({ length: 8 }, (_, i) => `M${i * 44 - (r % 2) * 22 + 1} ${y}h42v30h-42Z`)).join('')} />,
  arch: (
    <>
      <path className="sy-tab" d={ROW.map((y) => `M0 ${y}h320v30H0Z`).join('')} />
      <path className="sy-lay" d={ROW.flatMap((y, r) => [[6, 34], [62, 22], [104, 46], [172, 26], [218, 38], [276, 30]].map(([x, w]) => `M${(x + r * 47) % 290} ${y}h${w}v30h-${w}Z`)).join('')} />
      <path className="sy-shade" d={ROW.map((y) => `M0 ${y + 31}H320`).join('')} />
    </>
  ),
};
export function SxKinds() {
  const s = D.kinds;
  return (
    <section className="ha rs rs-gray" id="shingle-types" aria-labelledby="sx-kinds">
      <div className="container">
        <Head s={s} id="sx-kinds" />
        <div className="sx-kinds">
          {s.list.map((k) => (
            <div key={k.id}>
              <svg viewBox="0 0 320 110" aria-hidden="true">{KINDS[k.id]}</svg>
              <h3>{k.title}</h3>{k.pick && <p><b>{k.pick}</b></p>}
              <ul className="sx-signs is-one" role="list">{k.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </div>
        <Links links={s.links} />
      </div>
    </section>
  );
}
