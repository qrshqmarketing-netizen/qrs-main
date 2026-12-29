import { ProjectShow } from '@/components/home/HomeApproach';
import { cityMenu, LocAsk, LocCards, LocHero, LocLines, LocOverview, serviceCards } from '@/components/loc/LocBrief';
import FacebookFeed from '@/components/loc/FacebookFeed';
import Faq from '@/components/sections/Faq';
import OfficeMap from '@/components/sections/OfficeMap';
import JsonLd from '@/components/ui/JsonLd';
import { HOME, LOCATIONS_LINK } from '@/data/catalog';
import { LOCATION_PAGES } from '@/data/locationPages';
import { cityPath, findCity, findRegion, OTHER_PLACES, regionPath } from '@/data/locations';
import { projectsNear } from '@/data/projects';
import { permitOfficeFor } from '@/data/permitOffices';
import { SERVICES } from '@/data/services';
import { OFFICES, SITE_URL } from '@/data/site';
import { pageJsonLd } from '@/lib/structuredData';
import { heroOutcome } from '@/data/heroOutcomes';

// Office Facebook Pages (owner, November 2 2026): the city page whose office has a Page shows its 3 newest posts (FacebookFeed). The ID and
// token come from Vercel's environment variables, read here on the server only.
export const FACEBOOK_FEEDS = {
  'woodland-hills': { id: 'FACEBOOK_PAGE_ID', token: 'FACEBOOK_PAGE_TOKEN' },
  vernon: { id: 'FACEBOOK_VERNON_PAGE_ID', token: 'FACEBOOK_VERNON_PAGE_TOKEN' },
};

// Hero photos rotate across city pages until each city has its own
const PHOTOS = [
  { src: '/images/home-hero-drone-view.webp', position: 'center 40%' },
  { src: '/images/roof-drone-palms.webp', position: 'center 45%' },
];

// The photo beside a city's story, also its share picture: the page's own, else a finished project nearby (never a stand-in)
export function cityStory(slug) {
  const page = LOCATION_PAGES[slug];
  if (page.storyImage) return { src: page.storyImage, alt: page.storyImageAlt };
  if (page.image) return { src: page.image, alt: page.imageAlt || `${findCity(slug).city} from above`, position: page.imagePosition };
  const cover = projectsNear(slug).projects.find((p) => p.href);
  return cover && { src: cover.image, alt: cover.alt };
}
export function cityShareImage(slug) {
  const photo = cityStory(slug);
  return photo && { url: photo.src, alt: photo.alt };
}

// The facts and structured data every city page shares (the Woodland Hills page, app/service-areas/la-county/woodland-hills/, has its own layout)
export function cityPageData({ location, page, index = 0 }) {
  const { city, slug, county } = location;
  const region = findRegion(location.region);
  const photo = page.image ? { src: page.image, position: page.imagePosition } : PHOTOS[index % PHOTOS.length];
  const crumbs = [HOME, LOCATIONS_LINK, { label: region.name, href: regionPath(region.slug) }, { label: city, href: cityPath(slug) }];
  const office = OFFICES.find((o) => o.citySlug === slug);
  const schema = pageJsonLd({
    path: cityPath(slug),
    title: page.metaTitle,
    description: page.metaDescription,
    crumbs,
    service: {
      name: `Roofing in ${city}, CA`,
      type: 'roofing',
      // The city, plus any place without a page of its own that this page covers (`servedBy` in data/locations.js: West Hollywood on the Los Angeles page)
      area: [{ name: city, county }, ...OTHER_PLACES.filter((p) => p.servedBy === slug).map((p) => ({ name: p.city, county: p.county }))].map((a) => ({
        '@type': 'City',
        name: `${a.name}, CA`,
        containedInPlace: { '@type': 'AdministrativeArea', name: `${a.county}, CA` },
      })),
      catalog: SERVICES.map((s) => ({ name: s.schemaName, href: s.href })),
      // A city with a branch office is served from that office (see the offices in lib/structuredData.js)
      provider: office && office !== OFFICES[0] ? `${SITE_URL}${cityPath(slug)}#office` : undefined,
    },
    faqs: page.faqs,
    image: photo.src,
  });
  return { region, photo, crumbs, office, schema };
}

// A city page (e.g. /service-areas/la-county/pasadena/): short, on the location pages' shared sections (components/loc/LocBrief.jsx; owner, December 28 2026),
// with local copy from data/locationPages.js and the projects in the area (data/projects.js)
export default async function LocationPage({ location, page, index = 0 }) {
  const { city, slug } = location;
  const { region, crumbs, office, schema } = cityPageData({ location, page, index });
  const nearby = projectsNear(slug);
  const projects = nearby.projects.filter((p) => p.href); // a job photo with no project page has nothing to open
  const story = cityStory(slug);
  const commercial = page.offer === 'commercial';
  return (
    <main id="top" className="home-page showcase no-rhythm loc-brief">
      <JsonLd data={schema} />
      <LocHero crumbs={crumbs} title={page.h1 || page.metaTitle} slug={slug} name={city} office={office} commercial={commercial} />
      <LocOverview menu={cityMenu(location, region)} statement={heroOutcome(cityPath(slug))} intro={page.hero.sub} paragraphs={page.intro.paragraphs} photo={story} place={city} />
      <LocCards heading={`Roofing services in ${city}`} cards={serviceCards(commercial)} />
      <LocLines place={city} considerations={page.considerations} permit={permitOfficeFor(slug)} neighborhoods={page.neighborhoods} />
      {/* An office's Google Maps listing, when it has one (OFFICES[].mapEmbed in data/site.js; owner, October 27 2026) */}
      {office?.mapEmbed && <OfficeMap office={office} city={city} />}
      {/* Only real projects in or near this city (by the project's ZIP code pin); with none nearby, no section */}
      {projects.length > 0 && <ProjectShow projects={projects} heading={nearby.local ? `Roofing projects in ${city}` : `Recent roofing projects near ${city}`} />}
      {FACEBOOK_FEEDS[slug] && <FacebookFeed pageId={process.env[FACEBOOK_FEEDS[slug].id]} token={process.env[FACEBOOK_FEEDS[slug].token]} place={city} />}
      <Faq heading={`${city} roofing questions`} sub={`Straight answers for ${city} ${commercial ? 'clients' : 'homeowners'}.`} faqs={page.faqs} cta={false} />
      <LocAsk place={city} countyName={region.name} office={office} commercial={commercial} />
    </main>
  );
}
