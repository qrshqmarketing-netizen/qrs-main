import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import '@/components/la/LosAngeles.css';
import CityRules from '@/components/la/CityRules';
import HouseMatch from '@/components/la/HouseMatch';
import { LaOffices } from '@/components/la/LaSections';
import { ProjectShow } from '@/components/home/HomeApproach';
import { cityMenu, LocAsk, LocCards, LocHero, LocLines, LocOverview, serviceCards } from '@/components/loc/LocBrief';
import Faq from '@/components/sections/Faq';


import { cityPageData, cityShareImage, cityStory } from '@/components/templates/LocationPage';
import JsonLd from '@/components/ui/JsonLd';
import { heroOutcome } from '@/data/heroOutcomes';
import { LOCATION_PAGES } from '@/data/locationPages';
import { cityPath, findCity } from '@/data/locations';
import { projectsNear } from '@/data/projects';

import { pageMetadata } from '@/lib/pages';

// The Los Angeles page (owner, December 24 2026: "layout and elements and components unique to this topic"), in the home page's look: four LA house
// styles with a real job for each, what the city asks of a new roof, what you see and the job it needs, the three offices and their neighborhoods, and
// two quotes side by side. components/la/; words in data/pages/losAngeles.js; title, description, H1, intro and FAQs in data/locationPages.js.
const SLUG = 'los-angeles';
const page = LOCATION_PAGES[SLUG];
const location = findCity(SLUG);
const path = cityPath(SLUG);

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path, image: cityShareImage(SLUG) });

export default async function LosAngelesPage() {
  const { region, crumbs, office, schema } = cityPageData({ location, page });
  const [local, westHollywood, visit, jobs] = page.intro.paragraphs;
  const nearby = projectsNear(SLUG);
  return (
    <main id="top" className="home-page showcase no-rhythm loc-brief los-angeles">
      <JsonLd data={schema} />
      <LocHero crumbs={crumbs} title={page.h1} slug={SLUG} name={location.city} office={office} />
      <LocOverview menu={cityMenu(location, region)} statement={heroOutcome(path)} intro={page.hero.sub} paragraphs={[local, visit, jobs]} photo={cityStory(SLUG)} place={location.city} />
      <LocCards heading="Roofing services in Los Angeles" cards={serviceCards()} />
      <HouseMatch />
      <CityRules />
      <LocLines place={location.city} considerations={page.considerations} neighborhoods={page.neighborhoods} />
      <LaOffices text={westHollywood} />
      {nearby.projects.length > 0 && <ProjectShow projects={nearby.projects} heading="Recent roofs in and around Los Angeles" />}
      <Faq heading="Los Angeles roofing questions" sub="Straight answers for Los Angeles homeowners." faqs={page.faqs} cta={false} />
      <LocAsk place={location.city} countyName={region.name} office={office} />
    </main>
  );
}
