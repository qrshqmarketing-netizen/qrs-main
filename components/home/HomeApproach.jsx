import Image from 'next/image';
import Link from 'next/link';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight, PhoneIcon } from '@/components/ui/icons';
import { BBB, BUSINESS, GOOGLE_REVIEWS, OFFICES, PHONE, TEL } from '@/data/site';
import { toReel } from './ProjectReel';
import Rail from './Rail';
import ServiceShowroom from './ServiceShowroom';
import { COMMERCIAL_CARDS, HOME_CARDS } from '@/data/homeShowroom';
import './HomeApproach.css';

// The home page's sections (owner, December 22 2026; in mazdausa.com's manner since the same day: white page, one gray band, quiet capitals): the online estimate, one list of services, the "not
// sure?" strip, the worn-roof band and the quick facts. Real job photos only; every fact is one the site already states. English home only.
const photo = (name) => `/images/${name}.webp`;

const Actions = ({ light }) => (
  <div className="ha-actions">
    <SiteLink className="hs-btn solid" href="#roof-check">Free Estimate</SiteLink>
    <a className={`ha-call${light ? ' light' : ''}`} href={TEL}><PhoneIcon /> Call {PHONE}</a>
  </div>
);

export function EstimateBand() {
  return (
    <section className="ha ha-estimate">
      <div className="ha-estimate-photo"><Image src={photo('free-online-roof-estimate-roof-measurement')} alt="Example of a roof measured from above, with each section outlined and labeled with its area, pitch and edge lengths" fill sizes="(min-width: 901px) 50vw, 100vw" /></div>
      <div className="ha-estimate-text">
        <p className="st-label">Free online roof estimate</p>
        <h2>See a price range for your new roof</h2>
        <p>Enter your address and we measure the roof from aerial imagery. Pick your materials and see a ballpark. Your written price comes after a roofer has looked at it.</p>
        <Link className="hs-btn" href="/free-roof-estimate/">Get my price range</Link>
      </div>
    </section>
  );
}

export function ServiceList() {
  const intro = {
    home: <p><Rich text="Looking for roofers in LA, or a roof repair company near you in Orange County? As a family-owned local roofing company, our licensed roofers look at the roof first and tell you whether it needs a [roof repair](/roof-repair/) or a [roof replacement](/roof-replacement/)." /></p>,
    commercial: <p><Rich text="Looking for commercial roofing contractors in Los Angeles and Orange County? Our commercial roofers start with a roof survey, photos and a written scope and price your owners can approve. Then we plan the work around your tenants and operations. See [all commercial roofing](/commercial-roofing/)." /></p>,
  };
  return (
    <section className="ha ha-services" id="services">
      <div className="hs-wide">
        <h2>Roofing services we offer</h2>
        <ServiceShowroom cards={{ home: HOME_CARDS, commercial: COMMERCIAL_CARDS }} intro={intro} />
      </div>
    </section>
  );
}

// Finished jobs, one wide photo at a time with a counter (the cinematic reel, ProjectReel.jsx, stays on the service and hub pages)
export function ProjectShow({ projects }) {
  const items = projects.map(toReel);
  return (
    <section className="ha ha-projects" id="projects">
      <div className="container">
        <p className="st-label">Featured projects</p>
        <h2>Projects in Los Angeles &amp; Orange County</h2>
        <Rail single total={items.length} label="Featured projects">
          {items.map((p) => (
            <li key={p.href}>
              <article>
                <div className="hs-shot"><Image src={p.image} alt={p.alt} fill sizes="(min-width: 1300px) 1170px, 100vw" /></div>
                <h3>{p.label}</h3>
                <p>{p.description}</p>
                <SiteLink className="hs-btn" href={p.href} aria-label={`View the project: ${p.label}`}>View the project</SiteLink>
              </article>
            </li>
          ))}
        </Rail>
        <SiteLink className="hs-link" href="/projects/">See all projects</SiteLink>
      </div>
    </section>
  );
}

export function NotSure() {
  return (
    <section className="ha ha-ask">
      <div className="ha-ask-bar">
        <div>
          <h2>Not sure what your roof needs?</h2>
          <p>Start with a free roof evaluation. You get photos, a plain-English answer and a written price before any work.</p>
        </div>
        <Actions light />
      </div>
    </section>
  );
}

export function WornRoof() {
  return (
    <section className="ha ha-worn">
      <Image src={photo('shingle-roof-replacement-tear-off-drone-view')} alt="A shingle roof torn off down to the wood deck" fill sizes="100vw" />
      <div className="container">
        <div className="ha-worn-text">
          <h2>Is your roof old and worn out?</h2>
          <p>Age alone doesn’t mean you need a new roof. If the wear is in one place, we repair it. If it’s spread across the roof or the deck has gone soft, another patch only delays the work, and we’ll show you why in photos.</p>
          <p>Paying for it matters too. See your <Link href="/roof-financing/">roof financing options</Link>.</p>
          <Actions light />
        </div>
      </div>
    </section>
  );
}

export function QuickFacts() {
  const facts = [
    ['Company', BUSINESS.legalName],
    ['License', <a key="l" href="https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx" target="_blank" rel="noopener noreferrer">CSLB #{BUSINESS.license}</a>],
    ['Licensed since', BUSINESS.licenseSince.slice(0, 4)],
    ['Google reviews', <Link key="g" href="/reviews/">{GOOGLE_REVIEWS.count} reviews</Link>],
    ['BBB rating', <a key="b" href={BBB.url} target="_blank" rel="noopener noreferrer">{BBB.rating}, accredited</a>],
    ['Warranty', '10 years on workmanship (call for details)'],
    ['Offices', OFFICES.map((o) => o.name.replace(/ Office$/, '').replace('Valley', 'Woodland Hills')).join(', ')],
    ['Languages', 'English, Spanish, Tagalog'],
    ['Phone', <a key="p" href={TEL}>{PHONE}</a>],
  ];
  return (
    <section className="ha ha-facts">
      <Image src={photo('qrs-team-group-flat-roof')} alt="The QRS team on a flat roof" fill sizes="100vw" />
      <div className="container">
        <div className="ha-facts-text">
          <h2>Quick facts</h2>
          <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <SiteLink className="st-link" href="/credentials/">See our credentials <ArrowRight /></SiteLink>
        </div>
      </div>
    </section>
  );
}
