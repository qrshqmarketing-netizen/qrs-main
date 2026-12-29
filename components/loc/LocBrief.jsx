import Image from 'next/image';
import '@/app/home.css';
import '@/components/home/QrsHome.css';
import '@/components/home/HomeBrief.css';
import HeroFilm, { locationMap } from '@/components/home/HeroFilm';
import { QhAreaMap } from '@/components/home/QrsSections';
import MobileFold from '@/components/ui/MobileFold';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import QuickLeadForm from '@/components/widgets/QuickLeadForm';
import { MAIN_PAGES } from '@/data/homeBrief';
import { ALL_PLACES, cityPath, findCity, LOCATIONS, regionPath, REGIONS } from '@/data/locations';
import { nearestCities } from '@/data/nearYou';
import { SANTA_CLARA_OUTLINE, SERVICE_AREA_OUTLINE } from '@/data/serviceAreaOutline';
import { OFFICES, PHONE, TEL } from '@/data/site';
import { sentenceCase } from '@/lib/headings';
import './LocBrief.css';

// The sections of every location page (owner, December 28 2026, after sherritt.com/operations: its sections and patterns, our words, photos and maps),
// kept short: the place's map behind the heading; a small menu beside one statement and the local story; photo cards with cut corners to the pages that
// matter; short lines on what the roofs there deal with; the map with our offices; a short form. Words: data/locationPages.js, data/regionPages.js.
const src = (name) => (name.startsWith('/') ? name : `/images/${name}.webp`);
// "First sentence. The rest." -> the bold lead line, and what is left of the page's own intro line
function split(text = '') {
  const m = /^(.+?[.!?])\s+(?=[A-Z])/.exec(text);
  return m ? [m[1], text.slice(m[0].length)] : [text, ''];
}

export function LocHero({ crumbs, title, slug, name, office, commercial }) {
  const last = crumbs.length - 1;
  return (
    <HeroFilm
      title={sentenceCase(title)}
      commercial={commercial}
      background={locationMap(slug, name)}
      actions={[
        { label: commercial ? 'Request a Roof Survey' : 'Free Estimate', href: '#roof-check' },
        { label: `Call ${office?.phone || PHONE}`, href: office?.tel || TEL },
      ]}
      base={[
        <nav aria-label="Breadcrumb" key="crumbs">
          {crumbs.map((c, i) => (i === last ? <span aria-current="page" key={c.href}>{c.label}</span> : <span key={c.href}><SiteLink href={c.href}>{c.label}</SiteLink> / </span>))}
        </nav>,
        'Family-owned · Licensed since 2020',
      ]}
    />
  );
}

// The small menu: the county and the nearest city pages on a city page, the other counties on a county page
export const cityMenu = (location, region) => [
  [region.name, regionPath(region.slug)],
  // San Jose is about 300 miles from every other city page
  ...(region.slug === 'santa-clara-county' ? [] : nearestCities([location.lat, location.lng], 4, location.slug).map((slug) => [findCity(slug).city, cityPath(slug)])),
  ['All service areas', '/service-areas/'],
];
export const regionMenu = (region) => [
  ...REGIONS.filter((r) => r.slug !== region?.slug).map((r) => [r.name, regionPath(r.slug)]),
  ...(region ? [['All service areas', '/service-areas/']] : []),
];

export function LocOverview({ menu, statement, intro, paragraphs = [], photo, place }) {
  const [lead, rest] = split(intro);
  // Two short paragraphs, or one long one; the rest opens with a tap (it all stays in the page's HTML)
  const shown = paragraphs.slice(0, 2).join(' ').split(' ').length > 150 ? 1 : 2;
  const more = [rest, ...paragraphs.slice(shown)].filter(Boolean);
  return (
    <section className="hb lb-over" id="overview">
      <div className="hb-in lb-grid">
        <nav className="lb-nav" aria-label="Nearby service areas">
          <ul>
            <li><a href="#overview" aria-current="true">Overview</a></li>
            {menu.map(([label, href]) => <li key={href}><SiteLink href={href}>{label}</SiteLink></li>)}
          </ul>
        </nav>
        <div className="lb-body">
          <h2>{statement.replace(/__/g, '').replace(/\.$/, '')}</h2>
          <div className={`lb-story${photo ? '' : ' plain'}`}>
            <div>
              <p className="lb-lead"><Rich text={lead} /></p>
              {paragraphs.slice(0, shown).map((p) => <p key={p}><Rich text={p} /></p>)}
              {more.length > 0 && (
                <details>
                  <summary>More about roofing in {place}</summary>
                  {more.map((p) => <p key={p}><Rich text={p} /></p>)}
                </details>
              )}
            </div>
            {photo && (
              <div className="lb-photo">
                <Image src={photo.src} alt={photo.alt || ''} fill sizes="(min-width: 761px) 30vw, 100vw" style={photo.position ? { objectPosition: photo.position } : undefined} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Photo cards with cut corners: [title, href, photo, line, position]
export function LocCards({ heading, text, cards, id = 'services' }) {
  const many = cards.length > 4;
  const list = (
    <ul className={`hb-cards${many ? ' lb-many' : ''}`}>
      {cards.map(([title, href, image, line, position], i) => (
        <li key={href} className={many && i > 5 ? 'mfold-x' : undefined}>
          <SiteLink className="hb-card" href={href}>
            <Image src={src(image)} alt="" fill sizes={many ? '(min-width: 760px) 33vw, 100vw' : '(min-width: 760px) 50vw, 100vw'} style={position ? { objectPosition: position } : undefined} />
            <span className="hb-card-text">
              <b className="hb-card-title">{title}</b>
              <span className="hb-card-more"><span>{line}</span><span className="hb-card-go">Learn more</span></span>
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="hb lb-cards" id={id}>
      <div className="hb-in">
        <h2 className="hb-rule">{heading}</h2>
        {text && <p className="lb-text">{text}</p>}
        {many ? <MobileFold total={cards.length} shown={6} more="Show {n} more">{list}</MobileFold> : list}
      </div>
    </section>
  );
}

const P90029 = '/images/projects/flat-roof-replacement-los-angeles-90029/flat-los-angeles-90029-';
const COMMERCIAL = [
  ['Commercial Roof Repair', '/commercial-roofing/repair/', `${P90029}04.webp`, 'We trace the leak, fix the source and send photos you can forward to owners and tenants.'],
  ['Commercial Roof Replacement', '/commercial-roofing/replacement/', 'commercial-roof-replacement-tear-off-overhead-drone-view', 'Phased by section, so the building stays open while we work.'],
  ['Industrial Roofing', '/commercial-roofing/industrial/', 'vernon-industrial', 'Plants and facilities with crowded roofs, planned around production.'],
  ['Warehouse Roofing', '/commercial-roofing/warehouses/', 'recent-work-commercial-flat-roof-drone-view', 'Large low-slope roofs, surveyed and replaced section by section.'],
];
export const serviceCards = (commercial) => (commercial ? COMMERCIAL : MAIN_PAGES);

// Short marked lines: what the roofs there deal with, who issues the permit, the neighborhoods
export function LocLines({ place, considerations = [], permit, neighborhoods = [] }) {
  const items = [
    ...considerations.map((c) => [c.title, c.text]),
    ...(permit === undefined ? [] : [['Permits', `We pull the permit with ${permit ? permit.name : 'the local building department'}, and the inspection is booked when the roof is done.`]]),
    ...(neighborhoods.length ? [['Neighborhoods we serve', `${neighborhoods.join(', ')}.`]] : []),
  ];
  return (
    <section className="hb lb-lines" id="local">
      <div className="hb-in">
        <h2 className="hb-rule">What we plan for in {place}</h2>
        <dl>
          {items.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// The county's map with our offices and city pages, the offices beside it, and every other place we serve there
const SHAPE = { 'la-county': 'Los Angeles County', 'orange-county': 'Orange County', 'riverside-county': 'Western Riverside County', 'san-bernardino-county': 'Southwest San Bernardino County', 'santa-clara-county': 'Santa Clara County' };
// City pages whose names would print over each other on the map are left off it, office cities first (every city is a card above)
const clear = (list) => [...list].sort((a, b) => OFFICES.some((o) => o.citySlug === b.slug) - OFFICES.some((o) => o.citySlug === a.slug))
  .reduce((kept, c) => (kept.some((k) => Math.abs(k.lat - c.lat) < 0.035 && Math.abs(k.lng - c.lng) < 0.2) ? kept : [...kept, c]), []);
export function LocMap({ region, offices, places }) {
  const north = region.slug === 'santa-clara-county';
  const isNorth = (lat) => lat > 35;
  const pts = north ? SANTA_CLARA_OUTLINE.features[0].geometry.coordinates[0].map(([lng, lat]) => ({ lat, lng })) : ALL_PLACES.filter((p) => p.region === region.slug);
  const lats = pts.map((p) => p.lat);
  const lngs = pts.map((p) => p.lng);
  return (
    <section className="hb lb-map" id="map">
      <div className="hb-in">
        <h2 className="hb-rule">Where we work in {region.name}</h2>
        <div className="lb-map-grid">
          <div className="qh-scope">
            <QhAreaMap
              outline={north ? SANTA_CLARA_OUTLINE : SERVICE_AREA_OUTLINE}
              offices={OFFICES.filter((o) => isNorth(o.geo.latitude) === north)}
              cities={clear(LOCATIONS.filter((l) => isNorth(l.lat) === north))}
              cityLabels
              focus={SHAPE[region.slug]}
              bounds={{ w: Math.min(...lngs) - 0.12, e: Math.max(...lngs) + 0.12, s: Math.min(...lats) - 0.08, n: Math.max(...lats) + 0.08 }}
            />
          </div>
          <div>
            {offices.length > 0 && (
              <ul className="lb-offices">
                {offices.map((o) => (
                  <li key={o.name}>
                    <h3><SiteLink href={cityPath(o.citySlug)}>{o.name}</SiteLink></h3>
                    <p>{o.address.street}<br />{o.address.city}, CA {o.address.postalCode}</p>
                    <a href={o.tel || TEL}>{o.phone || PHONE}</a>
                  </li>
                ))}
              </ul>
            )}
            {places.length > 0 && (
              <>
                <h3 className="lb-also">{offices.length ? 'We also work in' : 'We work in'}</h3>
                <ul className="lb-places">
                  {places.map((p) => <li key={p.key}>{p.href ? <SiteLink href={p.href}>{p.name}</SiteLink> : p.name}</li>)}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// The short request form (its ids are the jump targets of every estimate link); the same lead route and note as the form that was in the hero
export function LocAsk({ place, countyName, office, commercial }) {
  const tel = office?.tel || TEL;
  return (
    <section className="hb hb-band hb-ask" id="roof-check">
      <Image src="/images/shingle-roof-replacement-tear-off-drone-view.webp" alt="" fill sizes="100vw" />
      <div className="hb-in">
        <h2>{commercial ? `Request a roof survey in ${place}` : `Book a free roof evaluation in ${place}`}</h2>
        <p>A roofer, not a salesperson, calls you back. A written scope and price comes before any work.</p>
        <div id="estimate">
          <QuickLeadForm
            title=""
            fine=""
            button={commercial ? 'Request my roof survey' : 'Book my free evaluation'}
            service={commercial ? 'Commercial or HOA roofing' : 'Roof inspection / roof check'}
            note={`Location page: ${place}${countyName && countyName !== place ? ` (${countyName})` : ''}.`}
            leadSource="location_form"
          />
        </div>
        <p className="hb-call"><SiteLink href="/roof-repair/emergency/">Leaking right now?</SiteLink> <a href={tel}>Call {office?.phone || PHONE}</a></p>
      </div>
    </section>
  );
}
