import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import '@/components/la/LosAngeles.css';
import CityRules from '@/components/la/CityRules';
import HouseMatch from '@/components/la/HouseMatch';
import { LaJobs, LaOffices, LaOverview, LaQuotes } from '@/components/la/LaSections';
import { ProjectShow } from '@/components/home/HomeApproach';
import { LocCityHero } from '@/components/loc/LocQhHero';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';
import LatestArticles from '@/components/sections/LatestArticles';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import TrustLogos from '@/components/sections/TrustLogos';
import { cityPageData } from '@/components/templates/LocationPage';
import JsonLd from '@/components/ui/JsonLd';
import { heroOutcome } from '@/data/heroOutcomes';
import { LOCATION_PAGES } from '@/data/locationPages';
import { cityPath, findCity } from '@/data/locations';
import { projectsNear } from '@/data/projects';
import { articlesFor } from '@/lib/articles';
import { pageMetadata } from '@/lib/pages';

// The Los Angeles page (owner, December 24 2026: "layout and elements and components unique to this topic"), in the home page's look: four LA house
// styles with a real job for each, what the city asks of a new roof, what you see and the job it needs, the three offices and their neighborhoods, and
// two quotes side by side. components/la/; words in data/pages/losAngeles.js; title, description, H1, intro and FAQs in data/locationPages.js.
const SLUG = 'los-angeles';
const page = LOCATION_PAGES[SLUG];
const location = findCity(SLUG);
const path = cityPath(SLUG);

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path });

export default async function LosAngelesPage() {
  const { region, photo, crumbs, office, schema } = cityPageData({ location, page });
  const [local, westHollywood, visit, jobs] = page.intro.paragraphs;
  const nearby = projectsNear(SLUG);
  return (
    <main id="top" className="home-page showcase no-rhythm los-angeles">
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
          photo={{ ...photo, alt: 'Los Angeles from above' }}
        />
      </div>
      <TrustLogos />
      <HouseMatch />
      <LaOverview heading={page.intro.heading} paragraphs={[local, visit]} considerations={page.considerations} />
      <CityRules />
      <LaJobs text={jobs} />
      <LaOffices text={westHollywood} />
      <LaQuotes />
      {nearby.projects.length > 0 && <ProjectShow projects={nearby.projects} heading="Recent roofs in and around Los Angeles" />}
      <ReviewMarquee singleRow heading="Roofing reviews near Los Angeles" places={[location.city, ...page.neighborhoods]} />
      <LatestArticles posts={await articlesFor(path)} heading="Roofing Articles for Los Angeles" />
      <Faq heading="Los Angeles Roofing FAQs" sub="Straight answers for Los Angeles homeowners." faqs={page.faqs} cta={false} />
      <RoofCheck />
      <FinalCta heading={page.final.heading} text={page.final.text} />
    </main>
  );
}
