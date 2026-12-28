import Faq from '@/components/sections/Faq';
import LatestArticles from '@/components/sections/LatestArticles';
import FinalCta from '@/components/sections/FinalCta';
import TrustLogos from '@/components/sections/TrustLogos';
import RoofCheck from '@/components/sections/RoofCheck';
import { QhHero } from '@/components/home/QrsSections';
import '@/components/home/QrsHome.css';
import '@/app/home.css';
import { ProjectShow } from '@/components/home/HomeApproach';
import RoofPlanner from '@/components/residential/RoofPlanner';
import { RsAreas, RsChoose, RsOverview, RsServices } from '@/components/residential/ResidentialSections';
import RoofTypes from '@/components/residential/RoofTypes';
import RoofSigns from '@/components/residential/RoofSigns';
import RoofAnswers from '@/components/residential/RoofAnswers';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import { HERO_ANNOTATIONS } from '@/data/site';
import { languagesFor } from '@/lib/lang';
import { projectCover, projectsShownOn } from '@/data/projectPages';
import { closingCta } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { HOME, RESIDENTIAL, RESIDENTIAL_TYPES } from '@/data/catalog';
import { RESIDENTIAL_PAGE as page } from '@/data/pages/residential';
import { heroOutcome } from '@/data/heroOutcomes';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';
import { articlesFor } from '@/lib/articles';

const base = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: RESIDENTIAL.href });
export const metadata = { ...base, alternates: { ...base.alternates, languages: languagesFor(RESIDENTIAL.href) } }; // the Spanish page is /es/residential-roofing/

const CRUMBS = [HOME, RESIDENTIAL];
const HERO_IMAGE = projectCover(RESIDENTIAL.href); // the hero's own photo, a finished job

const schema = pageJsonLd({
  path: RESIDENTIAL.href,
  title: page.metaTitle,
  description: page.metaDescription,
  type: 'CollectionPage',
  crumbs: CRUMBS,
  faqs: page.faqs,
  service: { name: RESIDENTIAL.label, type: page.keyword, catalog: RESIDENTIAL_TYPES.map((t) => ({ name: t.label, href: t.href })) },
  image: HERO_IMAGE,
});

// The Residential Roofing page (owner, December 23 2026: "layout and elements and components unique to this topic"): the home page's look
// (`showcase no-rhythm`) with sections made for a house: a roof plan to mark up, the three roof types side by side, four places to look, the four
// answers an evaluation ends with, every service by roof type, five questions for any roofer, and the offices. components/residential/;
// words in data/pages/residential.js and residentialSections.js. The plan, the types, the places and the answers are live 3D scenes (components/roof3d/). The Spanish page (/es/residential-roofing/) keeps its own layout.
export default async function ResidentialRoofingPage() {
  return (
    <main id="top" className="home-page showcase no-rhythm residential">
      <JsonLd data={schema} />
      <div className="qh-scope">
        <QhHero crumbs={CRUMBS} title={page.hero.heading} outcome={heroOutcome(RESIDENTIAL.href)} text={page.hero.intro} checks={page.hero.highlights || HERO_ANNOTATIONS.home} visual={false} />
      </div>
      <TrustLogos />
      <RoofPlanner />
      <RsOverview overview={page.overview} />
      <RoofTypes />
      <RoofSigns />
      <RoofAnswers />
      <RsServices finder={page.finder} />
      <RsChoose />
      <ProjectShow projects={projectsShownOn(RESIDENTIAL.href).projects} heading="Homes we have re-roofed" />
      <ReviewMarquee singleRow heading="Roofing reviews from the people we work for" />
      <RsAreas />
      <LatestArticles posts={await articlesFor(RESIDENTIAL.href)} heading="Related Roofing Articles" />
      <Faq heading="Residential roofing questions, answered" sub="Straight answers about residential roofing." faqs={page.faqs} cta={false} />
      <RoofCheck />
      <FinalCta {...closingCta(page.keyword)} />
    </main>
  );
}
