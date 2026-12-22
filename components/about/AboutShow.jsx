import Image from 'next/image';
import AbrValueTabs from './AbrValueTabs';
import { NUMBERS } from './AboutSections';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { cityPath } from '@/data/locations';
import { COMPANY, OFFICES, PHONE, TEL } from '@/data/site';
import './AboutShow.css';

// The About page's sections in the home page's manner (owner, December 22 2026, after mazdausa.com): white page, one gray band (the values), quiet
// wide-set capitals, large photos. The words are data/pages/about.js and data/site.js; buttons, links and tokens come from app/home.css and
// components/home/HomeApproach.css. The earlier versions are AboutRemote.jsx and AboutSections.jsx.
const Photo = ({ src, alt = '', position, sizes = '(min-width: 901px) 580px, 100vw' }) => (
  <Image src={`/images/${src}.webp`} alt={alt} fill sizes={sizes} quality={70} style={position ? { objectPosition: position } : undefined} />
);

const TILES = [
  ['/reviews/', 'Reviews', 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z'],
  ['/credentials/', 'Credentials', 'M12 3l8 3v6c0 4.5-3.3 7.8-8 9-4.7-1.2-8-4.5-8-9V6z M8.5 12l2.5 2.5 4.5-5'],
  ['/careers/', 'Careers', 'M3 8h18v12H3z M9 8V5h6v3 M3 13h18'],
  ['/projects/', 'View projects', 'M3 4h18v16H3z M3 17l6-6 5 5 3-3 4 4 M16 8h1v1h-1z'],
];

export function AboutTiles() {
  return (
    <nav className="home-shortcuts" aria-label="More about QRS">
      {TILES.map(([href, label, path]) => (
        <SiteLink key={href} href={href}>
          <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round"><path d={path} /></svg>
          {label}
        </SiteLink>
      ))}
    </nav>
  );
}

export function AsWho({ intro }) {
  return (
    <section className="ha as as-who" aria-labelledby="as-who">
      <div className="container">
        <p className="st-label">Who we are</p>
        <h2 id="as-who">{intro.heading}</h2>
        <p className="as-lead">{COMPANY.belief}</p>
        <div className="as-trio" aria-hidden="true">
          <div><Photo src="about-office-phone-headset" position="40% 30%" sizes="(min-width: 1200px) 380px, 33vw" /></div>
          <div><Photo src="about-office-team-member-mug" position="50% 20%" sizes="(min-width: 1200px) 380px, 33vw" /></div>
          <div><Photo src="about-office-clipboard" position="45% 40%" sizes="(min-width: 1200px) 380px, 33vw" /></div>
        </div>
        <div className="as-cols">
          {intro.paragraphs.map((p) => <p key={p.slice(0, 40)}><Rich text={p} /></p>)}
        </div>
      </div>
    </section>
  );
}

export function AsNumbers() {
  return (
    <section className="ha as as-numbers" aria-labelledby="as-numbers">
      <div className="container">
        <h2 id="as-numbers">A few numbers about us</h2>
        <dl>
          {NUMBERS.map((n) => (
            <div key={n.label}>
              <dt>{n.value}{n.unit && <small> {n.unit}</small>}</dt>
              <dd>{n.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function AsStory({ story }) {
  return (
    <section className="ha as as-story" aria-labelledby="as-story">
      <div className="container as-split">
        <div>
          <p className="st-label">{story.eyebrow}</p>
          <h2 id="as-story">{story.heading}</h2>
          <p><Rich text={story.paragraphs[0]} /></p>
        </div>
        <div className="as-photo"><Photo src="about-our-office-team-v2" alt="The Quality Roofing Specialists office team at their desks, one of them on the phone with a customer" position="50% 35%" /></div>
      </div>
    </section>
  );
}

// The mission over a real job, the words at the left
export function AsMission({ mission }) {
  return (
    <section className="ha ha-worn as-mission" aria-labelledby="as-mission">
      <Photo src="cta-shingle-reroof-crew-drone-view" alt="Roofers working on a shingle roof, seen from above" sizes="100vw" />
      <div className="container">
        <div className="ha-worn-text">
          <p className="st-label">{mission.eyebrow}</p>
          <h2 id="as-mission">{mission.heading}</h2>
          <p>{COMPANY.mission}</p>
          <p>{COMPANY.vision}</p>
        </div>
      </div>
    </section>
  );
}

// The values as tabs, no photos (owner, November 3 2026), on the page's one gray band
export function AsValues() {
  return (
    <section className="ha as as-values" aria-labelledby="as-values">
      <div className="container">
        <h2 id="as-values">Our values guide our work</h2>
        <AbrValueTabs values={COMPANY.values} />
      </div>
    </section>
  );
}

const STEP_PHOTOS = ['roofscan-360-roofer-tablet-chimney-flashing-v2', 'how-we-work-roofer-tablet-report', 'shingle-roof-replacement-tear-off-crew-drone-view', 'shingle-roof-completed-drone-view'];

export function AsProcess({ process }) {
  return (
    <section className="ha as as-process" aria-labelledby="as-process">
      <div className="container">
        <p className="st-label">{process.label}</p>
        <h2 id="as-process">{process.heading}</h2>
        <ol className="as-cards four">
          {process.items.map((s, i) => (
            <li key={s.title}>
              <div className="as-photo"><Photo src={STEP_PHOTOS[i]} sizes="(min-width: 1101px) 280px, (min-width: 621px) 46vw, 100vw" /></div>
              <h3><span>{i + 1}</span> {s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AsOffices() {
  return (
    <section className="ha as as-offices" aria-labelledby="as-offices">
      <div className="container">
        <h2 id="as-offices">Our offices</h2>
        <p className="as-sub">Our crews work from {OFFICES.length} offices. Each office has its own number, or call our main line, <a href={TEL}>{PHONE}</a>.</p>
        <ul>
          {OFFICES.map((o) => (
            <li key={o.name}>
              <h3>{o.name}</h3>
              <address>{o.address.street}<br />{o.address.city}, {o.address.region} {o.address.postalCode}</address>
              <a className="as-tel" href={o.tel || TEL}>{o.phone || PHONE}</a>
              <SiteLink className="hs-link" href={cityPath(o.citySlug)} aria-label={`Roofing near our ${o.name}`}>Roofing nearby</SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AsGiving({ text }) {
  return (
    <section className="ha as as-giving" aria-labelledby="as-giving">
      <div className="container as-split">
        <div>
          <p className="st-label">Giving back</p>
          <h2 id="as-giving">Rooted in the neighborhoods we roof</h2>
        </div>
        <p>{text}</p>
      </div>
    </section>
  );
}

export function AsJoin({ careers, partners }) {
  const cards = [
    { ...careers, photo: 'careers-hero-crew-shingle-roof' },
    { ...partners, photo: 'how-we-work-clean-site-multi-family-shingle' },
  ];
  return (
    <section className="ha as as-join" aria-labelledby="as-join">
      <div className="container">
        <h2 id="as-join">Work with us. Which one is for you?</h2>
        <ul className="as-cards two">
          {cards.map((c) => (
            <li key={c.heading}>
              <div className="as-photo"><Photo src={c.photo} position={c.position} /></div>
              <p className="st-label">{c.eyebrow}</p>
              <h3>{c.heading}</h3>
              <p>{c.paragraphs[0]}</p>
              <SiteLink className="hs-link" href={c.cta.href}>{c.cta.label}</SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
