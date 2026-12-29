import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import '@/components/woodland/Woodland.css';
import SunDay from '@/components/woodland/SunDay';
import ValleyFinder from '@/components/woodland/ValleyFinder';
import { WhPermits, WhRoofs } from '@/components/woodland/WoodlandSections';
import { ProjectShow } from '@/components/home/HomeApproach';
import FacebookFeed from '@/components/loc/FacebookFeed';
import { cityMenu, LocAsk, LocCards, LocHero, LocLines, LocOverview, serviceCards } from '@/components/loc/LocBrief';
import Faq from '@/components/sections/Faq';

import OfficeMap from '@/components/sections/OfficeMap';

import { cityPageData, cityShareImage, cityStory, FACEBOOK_FEEDS } from '@/components/templates/LocationPage';
import JsonLd from '@/components/ui/JsonLd';
import { heroOutcome } from '@/data/heroOutcomes';
import { LOCATION_PAGES } from '@/data/locationPages';
import { cityPath, findCity } from '@/data/locations';
import { projectsNear } from '@/data/projects';

import { pageMetadata } from '@/lib/pages';

// The Woodland Hills page (owner, December 23 2026: "layout and elements and components unique to this topic"), in the home page's look: where in the
// West Valley the home is, the sun over a Valley roof, what the heat does to each roof type, who issues the permit in each nearby city, the office
// and what to have ready. components/woodland/; words in data/pages/woodlandHills.js; title, description, H1, intro and FAQs in
// data/locationPages.js. It is the landing page of the office's Google listing.
const SLUG = 'woodland-hills';
const page = LOCATION_PAGES[SLUG];
const location = findCity(SLUG);
const path = cityPath(SLUG);

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path, image: cityShareImage(SLUG) });

export default async function WoodlandHillsPage() {
  const { region, crumbs, office, schema } = cityPageData({ location, page });
  const [local, visit, calabasas, services] = page.intro.paragraphs;
  const nearby = projectsNear(SLUG);
  const feed = FACEBOOK_FEEDS[SLUG];
  return (
    <main id="top" className="home-page showcase no-rhythm loc-brief woodland-hills">
      <JsonLd data={schema} />
      <LocHero crumbs={crumbs} title={page.h1} slug={SLUG} name={location.city} office={office} />
      <LocOverview menu={cityMenu(location, region)} statement={heroOutcome(path)} intro={page.hero.sub} paragraphs={[local, visit]} photo={cityStory(SLUG)} place={location.city} />
      <LocCards heading="Roofing services in Woodland Hills" cards={serviceCards()} />
      <ValleyFinder />
      <SunDay />
      <WhRoofs text={services} />
      <LocLines place={location.city} considerations={page.considerations} neighborhoods={page.neighborhoods} />
      <WhPermits office={office} text={[calabasas]} />
      <OfficeMap office={office} city={location.city} />
      {nearby.projects.length > 0 && <ProjectShow projects={nearby.projects} heading="Recent roofing projects near Woodland Hills" />}
      <FacebookFeed pageId={process.env[feed.id]} token={process.env[feed.token]} place={location.city} />
      <Faq heading="Woodland Hills roofing questions" sub="Straight answers for Woodland Hills homeowners." faqs={page.faqs} cta={false} />
      <LocAsk place={location.city} countyName={region.name} office={office} />
    </main>
  );
}
