import Image from 'next/image';
import SiteLink from '@/components/ui/SiteLink';
import { GOOGLE_REVIEWS as REVIEWS } from '@/data/reviews';
import { BBB, BUSINESS, GOOGLE_REVIEWS, TRUST_LOGOS } from '@/data/site';
import { LATEST_PROJECTS } from '@/data/projectPages';
import { PLACENTIA_PROJECT } from '@/data/pages/placentia-project';
import { LA_90029_PROJECT } from '@/data/pages/la-90029-project';
import { ES_SIMPLE } from '@/data/i18n/esSimpleHome';
import { ES_HOME_REVIEWS } from '@/data/i18n/esHome';
import { esHref } from '@/lib/lang';
import { HOME_VOICE, REVIEW_HEADLINES } from '@/data/homeVoice';
import './SimpleHome.css';

// Spanish (owner, December 15 2026): every section takes `lang`; words in data/i18n/esSimpleHome.js, keyed by the English
// English: the home page's wording in data/homeVoice.js (owner, December 15 2026), keyed by these lines, so the Spanish keys stay valid
const tx = (lang, s, vars = {}) => Object.entries(vars).reduce((out, [k, v]) => out.replaceAll(`{${k}}`, v), lang === 'es' ? ES_SIMPLE[s] ?? s : HOME_VOICE[s] ?? s);

// The short home page (owner, December 15 2026: "less content, set up like" a reference roofer's home page, keeping our hero video).
// Sections after the hero, top to bottom: who we are (two photos, a badge, three points, one button), three Google reviews, three trust
// points, a projects photo band, the two service cards (residential, commercial) with their pages, then the closing call to action
// (FinalCta, which carries the manufacturer logos). Every fact is one the site already states. The "Who we are" photos come from project
// pages (owner, December 15 2026: no stand-in or AI pictures there).

const year = new Date(BUSINESS.licenseSince).getUTCFullYear();

// The first whole sentences of a review, up to about 300 characters
const shorten = (text, max = 300) => {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const parts = t.match(/[^.!?]+[.!?]+/g) || [t];
  let out = '';
  for (const p of parts) {
    if ((out + p).length > max) break;
    out += p;
  }
  return (out || `${t.slice(0, max).replace(/\s+\S*$/, '')}…`).trim();
};

const PICKED = ['Samuel Mcilwee', 'Liron Yosef', 'Stella Ink LA'];

const SERVICES = [
  {
    title: 'Residential',
    href: '/residential-roofing/',
    image: '/images/home-services-residential-shingle-drone-view.webp',
    alt: 'A home with a new shingle roof seen from above',
    links: [
      ['Roof Repair', '/roof-repair/'],
      ['Roof Replacement', '/roof-replacement/'],
      ['Shingle Roofing', '/residential-roofing/shingle-roofing/'],
      ['Tile Roofing', '/residential-roofing/tile-roofing/'],
      ['Flat Roofing', '/residential-roofing/flat-roofing/'],
      ['Roof Inspection', '/roof-inspection/'],
    ],
  },
  {
    title: 'Commercial',
    href: '/commercial-roofing/',
    image: '/images/home-services-commercial-flat-roof-drone-view.webp',
    alt: 'A commercial building with a flat roof seen from above',
    links: [
      ['Commercial Roof Repair', '/commercial-roofing/repair/'],
      ['Commercial Roof Replacement', '/commercial-roofing/replacement/'],
      ['Commercial Roof Maintenance', '/commercial-roofing/maintenance/'],
      ['TPO Roofing', '/commercial-roofing/tpo-roofing/'],
      ['Industrial Roofing', '/commercial-roofing/industrial/'],
      ['Property Management Roofing', '/commercial-roofing/property-managers/'],
    ],
  },
];

export function SimpleAbout({ lang = 'en' }) {
  const T = (x, v) => tx(lang, x, v);
  return (
    <section className="sh-about" aria-labelledby="sh-about-h">
      <div className="container sh-about-in">
        <div className="sh-about-photos">
          <div className="sh-ph sh-ph-1">
            <Image src={PLACENTIA_PROJECT.image} alt={T('A home re-roofed in gray architectural shingles by QRS in Placentia')} fill sizes="(min-width: 901px) 30vw, 60vw" quality={60} />
          </div>
          <div className="sh-ph sh-ph-2">
            <Image src={LA_90029_PROJECT.image} alt={T('A commercial building with a new white flat roof replaced by QRS in Los Angeles')} fill sizes="(min-width: 901px) 24vw, 50vw" quality={60} />
          </div>
          <p className="sh-badge">
            <b>{year}</b>
            <span>{T('Licensed since')}</span>
          </p>
        </div>
        <div className="sh-about-copy">
          <p className="eyebrow">{T('Who we are')}</p>
          <h2 id="sh-about-h">{T('A roofer looks at your roof first')}</h2>
          <p>
            {T('Quality Roofing Specialists is a family-owned roofing contractor for homes, HOAs and commercial buildings. Every job starts the same way: a roofer looks at the roof, you get photos of what we find, and you get a written scope and price before any work begins.')}
          </p>
          <ul className="sh-points">
            <li>
              <b>{T('Written price first.')}</b> {T('No surprises once the work starts.')}
            </li>
            <li>
              <b>{T('Local crews.')}</b> {T('Each one works on one kind of roof: shingle, tile or flat.')}
            </li>
            <li>
              <b>{T('Work that’s backed.')}</b> {T('A 10-year workmanship warranty on installs (call for details).')}
            </li>
          </ul>
          <SiteLink className="btn btn-dark" href="/about-us/">
            {T('More about QRS')} <span className="arrow">→</span>
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

export function SimpleReviews({ lang = 'en' }) {
  const T = (x, v) => tx(lang, x, v);
  const google = TRUST_LOGOS.find((l) => l.id === 'google');
  // Spanish: three reviews with a translation (data/i18n/esHome.js ES_HOME_REVIEWS), labelled as translated
  const names = lang === 'es' ? Object.keys(ES_HOME_REVIEWS).slice(0, 3) : PICKED;
  const picked = names.map((n) => REVIEWS.find((r) => r.name === n)).filter(Boolean).map((r) => (lang === 'es' ? { ...r, text: ES_HOME_REVIEWS[r.name] } : r));
  return (
    <section className="sh-reviews" id="reviews" aria-labelledby="sh-rev-h">
      <div className="container">
        <div className="sh-head">
          <div>
            <p className="eyebrow">{T('Reviews')}</p>
            <h2 id="sh-rev-h">{T('What our customers say')}</h2>
            <p>{T('{count} Google reviews from homeowners and businesses we have roofed.', { count: GOOGLE_REVIEWS.count })}</p>
          </div>
          <a className="btn btn-line" href={google?.href} target="_blank" rel="noopener">
            {T('More reviews')} <span className="arrow">→</span>
          </a>
        </div>
        <ul className="sh-quotes">
          {picked.map((r) => (
            <li key={r.name}>
              <span className="sh-qmark" aria-hidden="true">“</span>
              {lang === 'en' && REVIEW_HEADLINES[r.name] && <p className="sh-qhead">{REVIEW_HEADLINES[r.name]}</p>}
              <blockquote>{shorten(r.text)}</blockquote>
              <p className="sh-who">
                <span className="sh-av" style={{ background: r.color }} aria-hidden="true">{r.name[0]}</span>
                <a href={r.url} target="_blank" rel="noopener">{r.name}</a>
                <small>{T(lang === 'es' ? 'Google review, translated from English' : 'Google review')}</small>
              </p>
            </li>
          ))}
        </ul>
        <p className="sh-bbb">
          <a href={BBB.url} target="_blank" rel="noopener">{T('BBB accredited, {rating} rating', { rating: BBB.rating })}</a>
        </p>
      </div>
    </section>
  );
}

export function SimpleTrust({ lang = 'en' }) {
  const T = (x, v) => tx(lang, x, v);
  const items = [
    [T('Roofer-led evaluation'), T('A roofer looks at your roof, takes photos and tells you in plain English what it needs.')],
    [T('Licensed, bonded & insured'), T('CSLB #{license}, licensed since {year}, and BBB accredited with an {rating} rating.', { license: BUSINESS.license, year, rating: BBB.rating })],
    [T('Clean, permitted work'), T('Permits pulled, tarps over your plants, daily cleanup and magnetic nail sweeps.')],
  ];
  return (
    <section className="sh-trust" aria-labelledby="sh-trust-h">
      <div className="container">
        <h2 id="sh-trust-h">{T('Why homeowners and businesses choose us')}</h2>
        <ul className="sh-trust-grid">
          {items.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SimpleProjectsBand({ lang = 'en' }) {
  const T = (x, v) => tx(lang, x, v);
  const cover = LATEST_PROJECTS[0];
  return (
    <section className="sh-band" aria-labelledby="sh-band-h">
      <div className="sh-band-bg" aria-hidden="true">
        <Image src={cover.image} alt="" fill sizes="100vw" quality={60} loading="lazy" />
      </div>
      <div className="container sh-band-in">
        <h2 id="sh-band-h">{T('See the roofs we have finished')}</h2>
        <p>{T('Real QRS jobs, each with its own photos and the story of the work.')}</p>
        <SiteLink className="btn btn-gold" href="/projects/">
          {T('View Projects')} <span className="arrow">→</span>
        </SiteLink>
      </div>
    </section>
  );
}

export function SimpleServices({ lang = 'en' }) {
  const T = (x, v) => tx(lang, x, v);
  return (
    <section className="sh-services" aria-labelledby="sh-svc-h">
      <div className="container">
        <p className="eyebrow">{T('Services')}</p>
        <h2 id="sh-svc-h">{T('Our services')}</h2>
        <ul className="sh-svc-grid">
          {SERVICES.map((s) => (
            <li key={s.title} className="sh-svc">
              <div className="sh-svc-ph">
                <Image src={s.image} alt={T(s.alt)} fill sizes="(min-width: 901px) 46vw, 92vw" quality={60} loading="lazy" />
              </div>
              <div className="sh-svc-body">
                <h3>
                  <SiteLink href={lang === 'es' ? esHref(s.href) : s.href}>{T(`${s.title} Roofing`)}</SiteLink>
                </h3>
                <ul>
                  {s.links.map(([label, href]) => (
                    <li key={href}>
                      <SiteLink href={href}>{T(label)}</SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
