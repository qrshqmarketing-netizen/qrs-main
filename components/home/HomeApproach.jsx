import Image from 'next/image';
import Link from 'next/link';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight, PhoneIcon } from '@/components/ui/icons';
import { BBB, BUSINESS, GOOGLE_REVIEWS, OFFICES, PHONE, TEL } from '@/data/site';
import './HomeApproach.css';

// The home page's sections after roofreplacementca.com's order (owner, December 22 2026): the online estimate, one list of services, the "not
// sure?" strip, the worn-roof band and the quick facts. Real job photos only; every fact is one the site already states. English home only.
const RES = '/residential-roofing';
const HOME_SERVICES = [
  ['Roof Replacement', '/roof-replacement/', 'shingle-roof-replacement-tear-off-crew-drone-view'],
  ['Roof Repair', '/roof-repair/', 'shingle-roof-repair-ridge-finish'],
  ['Roof Inspection', '/roof-inspection/', 'shingle-roof-inspection-overhead'],
  ['Emergency Repair', '/roof-repair/emergency/', 'flat-roof-replacement-tear-off-drone-view'],
  ['Shingle Roofing', `${RES}/shingle-roofing/`, 'shingle-roof-completed-drone-view'],
  ['Tile Roofing', `${RES}/tile-roofing/`, 'tile-roof-replacement-drone-view'],
  ['Flat Roofing', `${RES}/flat-roofing/`, 'flat-roof-replacement-white-cap-sheet-tile-coping-drone-view'],
  ['Tile Lift & Relay', `${RES}/tile-roofing/lift-and-relay/`, 'tile-lift-and-relay-crew-stacking-tiles-drone-view'],
  ['Torch-Down Roofing', `${RES}/flat-roofing/torch-down/`, 'flat-roof-torch-down-drone-view-services'],
  ['Cool Roofing', `${RES}/cool-roofing/`, 'cta-white-flat-roof-tile-coping-drone-view'],
  ['HOA & Multi-Family', `${RES}/hoa-multi-family/`, 'shingle-roof-care-multi-family'],
  ['Roof Maintenance', '/roof-maintenance-plans/', 'recent-work-shingle-row-drone-view'],
];
const BY_TYPE = [
  ['Shingle repair', `${RES}/shingle-roofing/repair/`],
  ['Tile repair', `${RES}/tile-roofing/repair/`],
  ['Flat roof repair', `${RES}/flat-roofing/repair/`],
  ['Shingle replacement', `${RES}/shingle-roofing/replacement/`],
  ['Tile replacement', `${RES}/tile-roofing/replacement/`],
  ['Flat roof replacement', `${RES}/flat-roofing/replacement/`],
];
const COMMERCIAL = [
  ['Commercial roof repair', '/commercial-roofing/repair/'],
  ['Commercial roof replacement', '/commercial-roofing/replacement/'],
  ['Commercial roof maintenance', '/commercial-roofing/maintenance/'],
  ['Industrial roofing', '/commercial-roofing/industrial/'],
  ['Warehouse roofing', '/commercial-roofing/warehouses/'],
  ['Property managers', '/commercial-roofing/property-managers/'],
  ['Office buildings', '/commercial-roofing/office-buildings/'],
  ['Retail stores', '/commercial-roofing/retail/'],
];
const photo = (name) => `/images/${name}.webp`;

const Actions = ({ light }) => (
  <div className="ha-actions">
    <SiteLink className="btn btn-gold" href="#roof-check">Free Estimate</SiteLink>
    <a className={`ha-call${light ? ' light' : ''}`} href={TEL}><PhoneIcon /> Call {PHONE}</a>
  </div>
);

export function EstimateBand() {
  return (
    <section className="own-band ha ha-estimate">
      <div className="ha-estimate-photo"><Image src={photo('free-online-roof-estimate-roof-measurement')} alt="Example of a roof measured from above, with each section outlined and labeled with its area, pitch and edge lengths" fill sizes="(min-width: 901px) 50vw, 100vw" /></div>
      <div className="ha-estimate-text">
        <p className="st-label">Free online roof estimate</p>
        <h2>See a price range for your new roof</h2>
        <p>Enter your address and we measure the roof from aerial imagery. Pick your materials and see a ballpark. Your written price comes after a roofer has looked at it.</p>
        <Link className="btn btn-gold" href="/free-roof-estimate/">Get my price range</Link>
      </div>
    </section>
  );
}

export function ServiceList() {
  return (
    <section className="own-band ha ha-services" id="services">
      <div className="container">
        <div className="ha-head">
          <p className="st-label">Services</p>
          <h2>Roofing services we offer</h2>
          <p><Rich text="Looking for roofers in LA, or a roof repair company near you in Orange County? As a family-owned local roofing company, our licensed roofers look at the roof first and tell you whether it needs a [roof repair](/roof-repair/) or a [roof replacement](/roof-replacement/)." /></p>
        </div>
        <ul className="ha-tiles">
          {HOME_SERVICES.map(([title, href, image]) => (
            <li key={href}>
              <SiteLink href={href}>
                <Image src={photo(image)} alt="" fill sizes="(min-width: 901px) 24vw, 48vw" quality={60} />
                <span>{title}</span>
              </SiteLink>
            </li>
          ))}
        </ul>
        <p className="ha-types"><b>By roof type:</b> {BY_TYPE.map(([t, href]) => <SiteLink key={href} href={href}>{t}</SiteLink>)}</p>
        <div className="ha-commercial" id="commercial">
          <div className="ha-commercial-photo"><Image src={photo('home-services-commercial-flat-roof-drone-view')} alt="A commercial building with a white flat roof seen from above" fill sizes="(min-width: 901px) 46vw, 100vw" /></div>
          <div>
            <h3>Commercial and industrial roofing</h3>
            <p>Looking for commercial roofing contractors in Los Angeles and Orange County? Our commercial roofers start with a roof survey, photos and a written scope and price your owners can approve. Then we plan the work around your tenants and operations.</p>
            <ul>
              {COMMERCIAL.map(([t, href]) => <li key={href}><SiteLink href={href}>{t} <ArrowRight /></SiteLink></li>)}
            </ul>
            <SiteLink className="st-link" href="/commercial-roofing/">All commercial roofing <ArrowRight /></SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NotSure() {
  return (
    <section className="own-band ha ha-ask">
      <div className="container">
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
    <section className="own-band ha ha-worn">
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
    <section className="own-band ha ha-facts">
      <Image src={photo('careers-hero-qrs-crew-group')} alt="The QRS crew on a flat roof" fill sizes="100vw" />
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
