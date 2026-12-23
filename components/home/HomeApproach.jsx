import Image from 'next/image';
import Link from 'next/link';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight, PhoneIcon } from '@/components/ui/icons';
import { BBB, BUSINESS, GOOGLE_REVIEWS, OFFICES, PHONE, TEL } from '@/data/site';
import { th } from '@/lib/langHome';
import { toReel } from './ProjectReel';
import Rail from './Rail';
import ServiceShowroom from './ServiceShowroom';
import { COMMERCIAL_CARDS, HOME_CARDS } from '@/data/homeShowroom';
import './HomeApproach.css';

// The home page's sections (owner, December 22 2026; in mazdausa.com's manner since the same day: white page, one gray band, quiet capitals): the online estimate, one list of services, the "not
// sure?" strip, the worn-roof band and the quick facts. Real job photos only; every fact is one the site already states. lang: 'es' on the Spanish home page (/es/), words in data/i18n/esHome.js; reword a text here and update its key there.
const photo = (name) => `/images/${name}.webp`;

// The service lineup's switch and filters: [id, label]
const GROUPS = {
  home: { label: 'Homes', filters: [['all', 'All'], ['repair', 'Repair'], ['replace', 'Replacement'], ['types', 'Roof types'], ['care', 'Inspection & care']], ask: 'Free Estimate' },
  commercial: { label: 'Commercial', filters: [['all', 'All'], ['service', 'Services'], ['building', 'Building types']], ask: 'Roof Survey' },
};

const Actions = ({ light, lang }) => (
  <div className="ha-actions">
    <SiteLink className="hs-btn solid" href="#roof-check">{th(lang, 'Free Estimate')}</SiteLink>
    <a className={`ha-call${light ? ' light' : ''}`} href={TEL}><PhoneIcon /> {th(lang, 'Call {phone}', { phone: PHONE })}</a>
  </div>
);

export function EstimateBand({ lang = 'en' }) {
  const T = (x, vars) => th(lang, x, vars);
  return (
    <section className="ha ha-estimate">
      <div className="ha-estimate-photo"><Image src={photo('free-online-roof-estimate-roof-measurement')} alt={T('Example of a roof measured from above, with each section outlined and labeled with its area, pitch and edge lengths')} fill sizes="(min-width: 901px) 50vw, 100vw" /></div>
      <div className="ha-estimate-text">
        <p className="st-label">{T('Free online roof estimate')}</p>
        <h2>{T('See a price range for your new roof')}</h2>
        <p>{T('Enter your address and we measure the roof from aerial imagery. Pick your materials and see a ballpark. Your written price comes after a roofer has looked at it.')}</p>
        <Link className="hs-btn" href="/free-roof-estimate/">{T('Get my price range')}</Link>
      </div>
    </section>
  );
}

export function ServiceList({ lang = 'en' }) {
  const T = (x, vars) => th(lang, x, vars);
  const intro = {
    home: <p><Rich text={T('Looking for roofers in LA, or a roof repair company near you in Orange County? As a family-owned local roofing company, our licensed roofers look at the roof first and tell you whether it needs a [roof repair](/roof-repair/) or a [roof replacement](/roof-replacement/).')} /></p>,
    commercial: <p><Rich text={T('Looking for commercial roofing contractors in Los Angeles and Orange County? Our commercial roofers start with a roof survey, photos and a written scope and price your owners can approve. Then we plan the work around your tenants and operations. See [all commercial roofing](/commercial-roofing/).')} /></p>,
  };
  // Card names, facts and labels in the page's language
  const cards = (list) => list.map(([title, href, image, facts, kind]) => [T(title), href, image, facts.map((f) => T(f)), kind]);
  const groups = Object.fromEntries(Object.entries(GROUPS).map(([id, g]) => [id, { label: T(g.label), ask: T(g.ask), filters: g.filters.map(([f, label]) => [f, T(label)]) }]));
  const words = { pick: T('Homes or commercial buildings'), show: T('Show'), services: T('roofing services'), explore: T('Explore') };
  return (
    <section className="ha ha-services" id="services">
      <div className="hs-wide">
        <h2>{T('Roofing services we offer')}</h2>
        <ServiceShowroom cards={{ home: cards(HOME_CARDS), commercial: cards(COMMERCIAL_CARDS) }} groups={groups} words={words} lang={lang} intro={intro} />
      </div>
    </section>
  );
}

// Finished jobs, one wide photo at a time with a counter (the cinematic reel, ProjectReel.jsx, stays on the service and hub pages)
export function ProjectShow({ projects, heading = 'Projects in Los Angeles & Orange County', lang = 'en' }) {
  const T = (x) => th(lang, x);
  const items = projects.map(toReel);
  return (
    <section className="ha ha-projects" id="projects">
      <div className="container">
        <p className="st-label">{T('Featured projects')}</p>
        <h2>{T(heading)}</h2>
        <Rail single total={items.length} lang={lang} label={T('Featured projects')}>
          {items.map((p) => (
            <li key={p.href}>
              <article>
                <div className="hs-shot"><Image src={p.image} alt={p.alt} fill sizes="(min-width: 1300px) 1170px, 100vw" /></div>
                <h3>{p.label}</h3>
                <p>{p.description}</p>
                <SiteLink className="hs-btn" href={p.href} aria-label={`${T('View the project')}: ${p.label}`}>{T('View the project')}</SiteLink>
              </article>
            </li>
          ))}
        </Rail>
        <SiteLink className="hs-link" href="/projects/">{T('See all projects')}</SiteLink>
      </div>
    </section>
  );
}

export function NotSure({ lang = 'en' }) {
  const T = (x, vars) => th(lang, x, vars);
  return (
    <section className="ha ha-ask">
      <div className="ha-ask-bar">
        <div>
          <h2>{T('Not sure what your roof needs?')}</h2>
          <p>{T('Start with a free roof evaluation. You get photos, a plain-English answer and a written price before any work.')}</p>
        </div>
        <Actions light lang={lang} />
      </div>
    </section>
  );
}

export function WornRoof({ lang = 'en' }) {
  const T = (x, vars) => th(lang, x, vars);
  return (
    <section className="ha ha-worn">
      <Image src={photo('shingle-roof-replacement-tear-off-drone-view')} alt={T('A shingle roof torn off down to the wood deck')} fill sizes="100vw" />
      <div className="container">
        <div className="ha-worn-text">
          {/* The home page's roof replacement section (owner, December 22 2026: target replacement on the home page too) */}
          <p className="st-label">{T('Is your roof old and worn out?')}</p>
          <h2>{T('Roof replacement in Los Angeles & Orange County')}</h2>
          <p>{T('Age alone doesn’t mean you need a new roof. If the wear is in one place, we repair it. If it’s spread across the roof or the deck has gone soft, another patch only delays the work, and we’ll show you why in photos.')}</p>
          <p>{T('A roof replacement starts at the wood deck. We tear off the old roof, replace damaged deck, then install new underlayment, flashing and your new roof. We pull the permit, and most homes take 3 to 5 days.')}</p>
          <p><Rich text={T('See [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/), [tile roof replacement](/residential-roofing/tile-roofing/replacement/), [flat roof replacement](/residential-roofing/flat-roofing/replacement/) and your [financing options](/roof-financing/).')} /></p>
          <SiteLink className="hs-link" href="/roof-replacement/">{T('More about roof replacement')}</SiteLink>
          <Actions light lang={lang} />
        </div>
      </div>
    </section>
  );
}

export function QuickFacts({ lang = 'en' }) {
  const T = (x, vars) => th(lang, x, vars);
  const facts = [
    [T('Company'), BUSINESS.legalName],
    [T('License'), <a key="l" href="https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx" target="_blank" rel="noopener noreferrer">CSLB #{BUSINESS.license}</a>],
    [T('Licensed since'), BUSINESS.licenseSince.slice(0, 4)],
    [T('Google reviews'), <Link key="g" href="/reviews/">{T('{n} reviews', { n: GOOGLE_REVIEWS.count })}</Link>],
    [T('BBB rating'), <a key="b" href={BBB.url} target="_blank" rel="noopener noreferrer">{T('{rating}, accredited', { rating: BBB.rating })}</a>],
    [T('Warranty'), T('10 years on workmanship (call for details)')],
    [T('Offices'), OFFICES.map((o) => o.name.replace(/ Office$/, '').replace('Valley', 'Woodland Hills')).join(', ')],
    [T('Languages'), T('English, Spanish, Tagalog')],
    [T('Phone'), <a key="p" href={TEL}>{PHONE}</a>],
  ];
  return (
    <section className="ha ha-facts">
      <Image src={photo('qrs-team-group-flat-roof')} alt={T('The QRS team on a flat roof')} fill sizes="100vw" />
      <div className="container">
        <div className="ha-facts-text">
          <h2>{T('Quick facts')}</h2>
          <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <SiteLink className="st-link" href="/credentials/">{T('See our credentials')} <ArrowRight /></SiteLink>
        </div>
      </div>
    </section>
  );
}
