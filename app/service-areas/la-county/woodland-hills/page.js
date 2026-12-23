import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import '@/components/woodland/Woodland.css';
import SunDay from '@/components/woodland/SunDay';
import ValleyFinder from '@/components/woodland/ValleyFinder';
import { WhOverview, WhPermits, WhReady, WhRoofs } from '@/components/woodland/WoodlandSections';
import { ProjectShow } from '@/components/home/HomeApproach';
import FacebookFeed from '@/components/loc/FacebookFeed';
import { LocCityHero } from '@/components/loc/LocQhHero';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';
import LatestArticles from '@/components/sections/LatestArticles';
import OfficeMap from '@/components/sections/OfficeMap';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import TrustLogos from '@/components/sections/TrustLogos';
import { cityPageData, FACEBOOK_FEEDS } from '@/components/templates/LocationPage';
import JsonLd from '@/components/ui/JsonLd';
import { heroOutcome } from '@/data/heroOutcomes';
import { LOCATION_PAGES } from '@/data/locationPages';
import { cityPath, findCity } from '@/data/locations';
import { projectsNear } from '@/data/projects';
import { articlesFor } from '@/lib/articles';
import { pageMetadata } from '@/lib/pages';

// The Woodland Hills page (owner, December 23 2026: "layout and elements and components unique to this topic"), in the home page's look: where in the
// West Valley the home is, the sun over a Valley roof, what the heat does to each roof type, who issues the permit in each nearby city, the office
// and what to have ready. components/woodland/; words in data/pages/woodlandHills.js; title, description, H1, intro and FAQs in
// data/locationPages.js. It is the landing page of the office's Google listing.
const SLUG = 'woodland-hills';
const page = LOCATION_PAGES[SLUG];
const location = findCity(SLUG);
const path = cityPath(SLUG);

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path });

export default async function WoodlandHillsPage() {
  const { region, photo, crumbs, office, schema } = cityPageData({ location, page });
  const [local, visit, calabasas, services] = page.intro.paragraphs;
  const nearby = projectsNear(SLUG);
  const feed = FACEBOOK_FEEDS[SLUG];
  return (
    <main id="top" className="home-page showcase no-rhythm woodland-hills">
      <JsonLd data={schema} />
      <div className="qh-scope">
        <LocCityHero
          crumbs={crumbs}
          title={page.h1 || page.metaTitle}
          outcome={heroOutcome(path)}
          text={page.hero.sub}
          location={location}
          region={region}
          office={office}
          photo={{ ...photo, alt: office.imageAlt }}
        />
      </div>
      <TrustLogos />
      <ValleyFinder />
      <WhOverview heading={page.intro.heading} paragraphs={[local, visit]} neighborhoods={page.neighborhoods} />
      <SunDay />
      <WhRoofs text={services} />
      <WhPermits office={office} text={[calabasas]} />
      <WhReady />
      {nearby.projects.length > 0 && <ProjectShow projects={nearby.projects} heading="Recent roofing projects near Woodland Hills" />}
      <ReviewMarquee singleRow heading="Roofing reviews near Woodland Hills" places={[location.city, ...page.neighborhoods]} />
      <OfficeMap office={office} city={location.city} />
      <FacebookFeed pageId={process.env[feed.id]} token={process.env[feed.token]} place={location.city} />
      <LatestArticles posts={await articlesFor(path)} heading="Roofing Articles for Woodland Hills" />
      <Faq heading="Woodland Hills Roofing FAQs" sub="Straight answers for Woodland Hills homeowners." faqs={page.faqs} cta={false} />
      <RoofCheck />
      <FinalCta heading={page.final.heading} text={page.final.text} />
    </main>
  );
}
