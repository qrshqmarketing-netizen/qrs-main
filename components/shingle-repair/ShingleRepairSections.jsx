import Image from 'next/image';
import SiteLink from '@/components/ui/SiteLink';
import { SHINGLE_REPAIR as D } from '@/data/pages/shingleRepair';
import { unmark } from '@/lib/richText';

// The Shingle Roof Repair page's own sections (owner, December 24 2026): words in data/pages/shingleRepair.js, the overview from the page's story
// (data/services/shingle.js).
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

export function SfOverview({ story }) {
  return (
    <section className="ha rs" aria-labelledby="sf-overview">
      <div className="container rs-split">
        <div>
          <p className="st-label">{story.label}</p>
          <h2 id="sf-overview">{unmark(story.lead)}</h2>
          <p>{story.text}</p>
          <p>{D.overview.check}</p>
          <ul className="sf-check" role="list">{story.principles[0].bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
        <Figure s={D.overview} />
      </div>
    </section>
  );
}

// A roof from the front with the new shingles in gold: loose in the middle of the slope, or the whole slope up to its edges
const WAYS = {
  spare: <><path className="sf-r" d="M20 100L62 34H178L220 100Z" /><path className="sf-n" d="M104 60H126V74H104ZM115 74H137V88H115Z" opacity=".55" /></>,
  close: <><path className="sf-r" d="M20 100L62 34H178L220 100Z" /><path className="sf-n" d="M104 60H126V74H104ZM115 74H137V88H115Z" /></>,
  slope: <><path className="sf-r" d="M20 100L62 34H178L220 100Z" /><path className="sf-n" d="M20 100L62 34H178L220 100Z" /></>,
};
export function SfMatch() {
  const s = D.match;
  return (
    <section className="ha rs" id="match" aria-labelledby="sf-match">
      <div className="container">
        <Head s={s} id="sf-match" />
        <div className="rs-split sf-match">
          <ul role="list">
            {s.ways.map((w) => (
              <li key={w.id}>
                <svg viewBox="0 0 240 110" aria-hidden="true">{WAYS[w.id]}<path className="sf-l" d="M20 100H220M62 34H178M42 66H198M52 50H188M31 83H209" /></svg>
                <div><h3>{w.title}</h3><p>{w.text}</p></div>
              </li>
            ))}
          </ul>
          <Figure s={s} />
        </div>
        <SiteLink className="rs-text-link" href={s.more.href}>{s.more.label}</SiteLink>
      </div>
    </section>
  );
}

export function SfWind() {
  const s = D.wind;
  return (
    <section className="ha rs rs-gray" id="after-wind" aria-labelledby="sf-wind">
      <div className="container">
        <Head s={s} id="sf-wind" />
        <div className="sf-wind">
          <ol role="list">{s.items.map((i) => <li key={i.title}><h3>{i.title}</h3><p>{i.text}</p></li>)}</ol>
          <div className="sf-stop">
            <h3>{s.stop.title}</h3><p>{s.stop.text}</p>
            <SiteLink className="rs-text-link" href={s.stop.link.href}>{s.stop.link.label}</SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SfChoose() {
  const s = D.choose;
  return (
    <section className="ha rs" id="which" aria-labelledby="sf-choose">
      <div className="container">
        <Head s={s} id="sf-choose" />
        <ul className="sf-choose" role="list">
          {s.options.map((o) => (
            <li className={o.here ? 'is-here' : undefined} key={o.title}>
              <h3>{o.title}</h3><p>{o.when}</p><p><b>{o.what}</b></p>
              <SiteLink className="rs-text-link" href={o.link.href}>{o.link.label}</SiteLink>
            </li>
          ))}
        </ul>
        <p className="rs-more">{s.more} {s.links.map((l) => <SiteLink className="hs-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
      </div>
    </section>
  );
}
