import Image from 'next/image';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { PhoneIcon } from '@/components/ui/icons';
import { cityPath, LOCATIONS, REGIONS, regionPath } from '@/data/locations';
import { REPLACEMENT_SECTIONS as S } from '@/data/pages/replacementSections';
import { PROJECT_PAGES } from '@/data/projectPages';
import { replacementProjectsByRegion } from '@/data/projects';
import { PHONE, TEL } from '@/data/site';
import JobCompare from './JobCompare';
import '../home/HomeApproach.css';
import '../commercial/Commercial.css';
import './Replacement.css';

// The Roof Replacement page's own sections (owner, December 23 2026): words in data/pages/replacementSections.js and ROOF_REPLACEMENT_HUB.
const Head = ({ s, id }) => (
  <>
    <p className="st-label">{s.label}</p>
    <h2 id={id}>{s.heading}</h2>
    {s.text && <p className="rs-sub">{s.text}</p>}
  </>
);

export function RvOverview({ overview }) {
  const o = S.overview;
  return (
    <section className="ha rs" aria-labelledby="rv-overview">
      <div className="container rs-split">
        <figure className="rs-figure">
          <div className="rs-photo"><Image src={o.image} alt={o.alt} fill sizes="(min-width: 901px) 560px, 100vw" /></div>
          <figcaption>{o.caption} <SiteLink href={o.link.href}>{o.link.label}</SiteLink></figcaption>
        </figure>
        <div>
          <h2 id="rv-overview">{overview.heading}</h2>
          {overview.paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
        </div>
      </div>
    </section>
  );
}

export function RvCompare() {
  const s = S.compare;
  const jobs = s.projects.map((j) => ({ ...j, page: PROJECT_PAGES.find((p) => p.path === j.href) })).filter((j) => j.page?.reveal).map(({ page, ...j }) => {
    const shot = (n, [scale, x, y]) => ({ ...page.photos[n], style: { transform: `translate(${x}cqi, calc(-50% + ${y}cqi)) scale(${scale})` } });
    return { href: j.href, label: j.label, start: j.start || 50, before: shot(page.reveal.before, j.before), after: shot(page.reveal.after, j.after) };
  });
  if (!jobs.length) return null;
  return (
    <section className="ha rs rs-gray" id="during-and-after" aria-labelledby="rv-compare">
      <div className="container"><Head s={s} id="rv-compare" /><JobCompare jobs={jobs} during={s.during} after={s.after} /></div>
    </section>
  );
}

export function RvOptions() {
  const s = S.options;
  return (
    <section className="ha rs" id="services" aria-labelledby="rv-options">
      <div className="container">
        <Head s={s} id="rv-options" />
        <ul className="ro" role="list">
          {s.items.map((o) => (
            <li key={o.href}>
              <div className="ro-photo"><Image src={o.image} alt="" fill sizes="(min-width: 901px) 280px, (min-width: 621px) 50vw, 100vw" /></div>
              <h3>{o.title}</h3>
              <dl><div><dt>{s.fits}</dt><dd>{o.fits}</dd></div><div><dt>{s.know}</dt><dd>{o.know}</dd></div></dl>
              <SiteLink className="rs-text-link" href={o.href}>{o.link}</SiteLink>
            </li>
          ))}
        </ul>
        <p className="rs-more">{s.more} {s.links.map((l) => <SiteLink className="hs-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
      </div>
    </section>
  );
}

export function RvDays() {
  const s = S.days;
  return (
    <section className="ha rs rs-gray" id="timeline" aria-labelledby="rv-days">
      <div className="container">
        <Head s={s} id="rv-days" />
        <ol className="rd" role="list">
          {s.steps.map((d) => (
            <li key={d.when}>
              <h3>{d.when}</h3>
              <p className="rd-noise"><span aria-hidden="true">{[1, 2, 3].map((n) => <i className={n <= d.noise ? 'is-loud' : undefined} key={n} />)}</span><span className="sr-only">{s.noise}: </span>{d.noiseText}</p>
              <h4>{s.roof}</h4><p>{d.roof}</p>
              <h4>{s.house}</h4><p>{d.house}</p>
            </li>
          ))}
        </ol>
        <p className="rs-more">{s.links.map((l) => <SiteLink className="hs-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
      </div>
    </section>
  );
}

export function RvPlace({ highlights }) {
  return (
    <section className="ha rs" aria-labelledby="rv-place">
      <div className="container">
        <h2 id="rv-place">{highlights.heading}</h2>
        <ul className="rv-three" role="list">{highlights.points.map((p) => <li key={p.title}><h3>{p.title}</h3><p><Rich text={p.text} /></p></li>)}</ul>
      </div>
    </section>
  );
}

export function RvPrice() {
  const s = S.price;
  return (
    <section className="ha rs rs-answers own-band rv-price" id="price" aria-labelledby="rv-price">
      <div className="container rs-choose">
        <div>
          <Head s={s} id="rv-price" />
          <div className="ha-actions">
            <SiteLink className="hs-btn" href={s.estimate.href}>{s.estimate.label}</SiteLink>
            <a className="ha-call" href={TEL}><PhoneIcon /> Call {PHONE}</a>
          </div>
          <p className="rv-links">{s.links.map((l) => <SiteLink className="rs-text-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
        </div>
        <table className="rq">
          <thead><tr><th scope="col"><span className="sr-only">What</span></th><th scope="col">{s.less}</th><th scope="col">{s.more}</th></tr></thead>
          <tbody>{s.rows.map(([name, less, more]) => <tr key={name}><th scope="row">{name}</th><td>{less}</td><td>{more}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}

// Every replacement project, grouped by county (owner, November 24 2026: "roof replacement near me"); a new project shows up by itself
export function RvNear() {
  const groups = replacementProjectsByRegion(REGIONS);
  const total = groups.reduce((n, g) => n + g.projects.length, 0);
  return (
    <section className="ha rs" id="near-you" aria-labelledby="rv-near">
      <div className="container">
        <Head s={S.near} id="rv-near" />
        <p className="rs-sub"><Rich text={`These are ${total} roofs we’ve replaced, each with its own photos. We pull the permit with your city’s building department, or the county’s in unincorporated areas. Our [roof replacement guide](/blog/roof-replacement-guide/) explains permits and paperwork.`} /></p>
        {groups.map(({ region, projects }) => {
          const cities = LOCATIONS.filter((l) => l.region === region.slug);
          return (
            <div className="rn" key={region.slug}>
              <div>
                <h3><SiteLink href={regionPath(region.slug)}>Roof replacements in {region.name}</SiteLink></h3>
                {cities.length > 0 && <p>Roofers near you: {cities.map((c, i) => <span key={c.slug}>{i > 0 && ', '}<SiteLink href={cityPath(c.slug)}>{c.city}</SiteLink></span>)}</p>}
                {projects.length > 6 && <SiteLink className="rs-text-link" href="/projects/">See all {projects.length} on the map</SiteLink>}
              </div>
              <ul role="list">
                {projects.slice(0, 6).map((p) => (
                  <li key={p.href}><SiteLink href={p.href}><span className="rn-photo">{p.image && <Image src={p.image} alt={p.alt || ''} fill sizes="(min-width: 901px) 250px, 46vw" quality={60} />}</span>{p.label || p.title}</SiteLink></li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
