import Image from 'next/image';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { PhoneIcon } from '@/components/ui/icons';
import { REPAIR_SECTIONS as S } from '@/data/pages/repairSections';
import { PHONE, TEL } from '@/data/site';
import '../commercial/Commercial.css';
import './Repair.css';

// The Roof Repair page's own sections (owner, December 23 2026): words in data/pages/repairSections.js and ROOF_REPAIR_HUB (data/services/serviceHubs.js).
const Head = ({ s, id }) => (
  <>
    <p className="st-label">{s.label}</p>
    <h2 id={id}>{s.heading}</h2>
    {s.text && <p className="rs-sub">{s.text}</p>}
  </>
);
const Signs = ({ items }) => <ul role="list">{items.map((t) => <li key={t}>{t}</li>)}</ul>;

export function RrOverview({ overview }) {
  const o = S.overview;
  return (
    <section className="ha rs" aria-labelledby="rr-overview">
      <div className="container rs-split">
        <div>
          <h2 id="rr-overview">{overview.heading}</h2>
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

export function RrUrgency() {
  const { now, others, ...s } = S.urgency;
  return (
    <section className="ha rs rs-gray" id="urgency" aria-labelledby="rr-urgency">
      <div className="container">
        <Head s={s} id="rr-urgency" />
        <div className="ru">
          <div className="ru-now">
            <h3>{now.title}</h3>
            <Signs items={now.signs} />
            <p>{now.todo}</p>
            <a className="ru-tel" href={TEL}><PhoneIcon /> {PHONE}</a>
            <p>{now.note}</p>
            <SiteLink className="rs-text-link" href={now.link.href}>{now.link.label}</SiteLink>
          </div>
          {others.map((o) => (
            <div key={o.title}>
              <h3>{o.title}</h3>
              <Signs items={o.signs} />
              <p>{o.text}</p>
              <SiteLink className="rs-text-link" href={o.link.href}>{o.link.label}</SiteLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RrMenu() {
  const s = S.menu;
  return (
    <section className="ha rs" id="services" aria-labelledby="rr-menu">
      <div className="container">
        <Head s={s} id="rr-menu" />
        <div className="rm3">
          {s.roofs.map((r) => (
            <div key={r.title}>
              <h3>{r.title}</h3>
              <dl>
                {r.rows.map(([problem, fix]) => <div key={problem}><dt><span className="sr-only">{s.problem}: </span>{problem}</dt><dd><span className="sr-only">{s.fix}: </span><Rich text={fix} /></dd></div>)}
              </dl>
              <SiteLink className="rs-text-link" href={r.href}>{r.link}</SiteLink>
            </div>
          ))}
        </div>
        <p className="rs-more">{s.more} {s.links.map((l) => <SiteLink className="hs-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
      </div>
    </section>
  );
}

export function RrLasts() {
  const s = S.lasts;
  return (
    <section className="ha rs" aria-labelledby="rr-lasts">
      <div className="container">
        <Head s={s} id="rr-lasts" />
        <div className="rl">
          {s.items.map((it) => (
            <div className={it.good ? 'is-good' : undefined} key={it.tag}>
              <div className="rl-photo"><Image src={it.image} alt={it.alt} fill sizes="(min-width: 761px) 50vw, 100vw" /></div>
              <h3>{it.tag}</h3>
              <Signs items={it.points} />
            </div>
          ))}
        </div>
        <SiteLink className="rs-text-link" href={s.link.href}>{s.link.label}</SiteLink>
      </div>
    </section>
  );
}
