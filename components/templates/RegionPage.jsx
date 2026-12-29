import { ProjectShow } from '@/components/home/HomeApproach';
import { LocAsk, LocCards, LocHero, LocLines, LocMap, LocOverview, regionMenu, serviceCards } from '@/components/loc/LocBrief';
import { placeCards } from '@/components/loc/LocHub';
import Faq from '@/components/sections/Faq';
import JsonLd from '@/components/ui/JsonLd';
import { HOME, LOCATIONS_LINK } from '@/data/catalog';
import { LOCATION_PAGES } from '@/data/locationPages';
import { ALL_PLACES, citiesIn, cityPath, findCity, REGIONS, regionPath } from '@/data/locations';
import { projectsInRegion, projectsNear } from '@/data/projects';
import { SERVICES } from '@/data/services';
import { OFFICES } from '@/data/site';
import { pageJsonLd } from '@/lib/structuredData';
import { heroOutcome } from '@/data/heroOutcomes';

// Hero photos rotate across region pages until each region has its own
const PHOTOS = [
  { src: '/images/home-hero-drone-view.webp', alt: 'Aerial view of a Southern California neighborhood of shingle-roofed homes', position: 'center 45%' },
  { src: '/images/roof-drone-palms.webp', alt: 'Aerial view of a shingle roof on a home with palm trees', position: 'center 40%' },
];

// A county page (e.g. /service-areas/la-county/): short, on the location pages' shared sections (components/loc/LocBrief.jsx; owner, December 28 2026).
// Copy comes from data/regionPages.js.
export default async function RegionPage({ region, page }) {
  const path = regionPath(region.slug);
  const cities = citiesIn(region.slug);
  const offices = OFFICES.filter((o) => findCity(o.citySlug)?.region === region.slug);
  const photo = page.image ? { src: page.image, alt: page.imageAlt || '' } : PHOTOS[REGIONS.indexOf(region) % PHOTOS.length];
  const crumbs = [HOME, LOCATIONS_LINK, { label: region.name, href: path }];
  const schema = pageJsonLd({
    path,
    title: page.metaTitle,
    description: page.metaDescription,
    type: 'CollectionPage',
    crumbs,
    parts: cities.map((l) => ({ label: `${l.city} Roofing`, href: cityPath(l.slug) })),
    service: {
      name: `Roofing in ${region.name}, ${region.state}`,
      type: 'roofing',
      area: [
        { '@type': 'AdministrativeArea', name: `${region.name}, ${region.state}`, containedInPlace: { '@type': 'State', name: 'California' } },
        ...ALL_PLACES.filter((p) => p.region === region.slug).map((p) => ({ '@type': 'City', name: `${p.city}, ${region.state}` })),
      ],
      catalog: SERVICES.map((s) => ({ name: s.schemaName, href: s.href })),
    },
    faqs: page.faqs,
    image: photo.src,
  });
  const cards = cities.map((l) => {
    const c = LOCATION_PAGES[l.slug];
    return [l.city, cityPath(l.slug), c.image || c.storyImage || projectsNear(l.slug).projects[0].image, c.blurb, c.imagePosition];
  });
  const projects = projectsInRegion(region.slug);
  return (
    <main id="top" className="home-page showcase no-rhythm loc-brief">
      <JsonLd data={schema} />
      <LocHero crumbs={crumbs} title={page.hero.heading} slug={region.slug} name={region.name} office={offices.length === 1 ? offices[0] : undefined} />
      <LocOverview menu={regionMenu(region)} statement={heroOutcome(path)} intro={page.hero.intro} paragraphs={page.intro.paragraphs} photo={photo} place={region.name} />
      {/* The county's city pages; a county with none yet shows the main services */}
      <LocCards id="cities" heading={cards.length ? `Roofers by city in ${region.name}` : `Roofing services in ${region.name}`} cards={cards.length ? cards : serviceCards()} />
      <LocLines place={region.name} considerations={page.considerations} />
      <LocMap region={region} offices={offices} places={placeCards(region.slug)} />
      {projects.length > 0 && <ProjectShow projects={projects} heading={`Roofing projects in ${region.name}`} />}
      <Faq heading={`${region.name} roofing questions`} sub={`Straight answers for property owners across ${region.name}.`} faqs={page.faqs} cta={false} />
      <LocAsk place={region.name} office={offices.length === 1 ? offices[0] : undefined} />
    </main>
  );
}
