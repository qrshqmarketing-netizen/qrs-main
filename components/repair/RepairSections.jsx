import RepairFixes from '@/components/repair/RepairFixes';
import { Live } from '@/components/roof3d/RoofScene';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { PhoneIcon } from '@/components/ui/icons';
import { REPAIR_SECTIONS as S } from '@/data/pages/repairSections';
import { PHONE, TEL } from '@/data/site';
import '../commercial/Commercial.css';
import './Repair.css';

// The Roof Repair page's own sections (owner, December 23 2026; 3D scenes in place of the photos since December 28, components/roof3d/): words in data/pages/repairSections.js and ROOF_REPAIR_HUB (data/services/serviceHubs.js).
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
          <Live name="joint" pic="joint-open" state="open" what="the chimney" className="r3-roof r3-joint" phone={false} />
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
            <Live name="urgency" pic="urgency-now" state="now" what="the house" className="r3-room" phone={false} />
            <h3>{now.title}</h3>
            <Signs items={now.signs} />
            <p>{now.todo}</p>
            <a className="ru-tel" href={TEL}><PhoneIcon /> {PHONE}</a>
            <p>{now.note}</p>
            <SiteLink className="rs-text-link" href={now.link.href}>{now.link.label}</SiteLink>
          </div>
          {others.map((o) => (
            <div key={o.title}>
              <Live name="urgency" pic={`urgency-${o.kind}`} state={o.kind} what="the house" className="r3-room" phone={false} />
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
          {s.roofs.map((r) => <RepairFixes roof={r} problem={s.problem} fix={s.fix} key={r.title} />)}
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
              <Live name="joint" pic={`joint-${it.scene}`} state={it.scene} what="the chimney" className="r3-side" phone={false} />
              <h3>{it.tag}</h3>
              <Signs items={it.points} />
            </div>
          ))}
        </div>
        <SiteLink className="rs-text-link" href={s.link.href}>{s.link.label}</SiteLink>
        <p className="cm-drawn">{s.drawn}</p>
      </div>
    </section>
  );
}
