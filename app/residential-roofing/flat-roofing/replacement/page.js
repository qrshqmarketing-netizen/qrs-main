import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import '@/components/flat-replacement/FlatReplacement.css';
import { FnDetails, FnOver, FnOverview, FnPrice, FnSurface } from '@/components/flat-replacement/FlatReplacementSections';
import JobDays from '@/components/flat-replacement/JobDays';
import WaterPlan from '@/components/flat-replacement/WaterPlan';
import { ProjectShow } from '@/components/home/HomeApproach';
import { RsAreas } from '@/components/residential/ResidentialSections';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';
import LatestArticles from '@/components/sections/LatestArticles';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import TrustLogos from '@/components/sections/TrustLogos';
import { ServiceQhHero } from '@/components/templates/qhHeroes';
import { serviceMetadata } from '@/components/templates/sectionPages';
import { closingCta, faqHeading, faqSub, nearYou, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import Rich from '@/components/ui/Rich';
import { findService, serviceCrumbs, FLAT } from '@/data/content';
import { FLAT_REPLACEMENT } from '@/data/pages/flatReplacement';
import { projectsShownOn } from '@/data/projectPages';
import { articlesFor } from '@/lib/articles';
import { pageJsonLd } from '@/lib/structuredData';

// The Flat Roof Replacement page (owner, December 24 2026: "layout and elements and components unique to this topic"), in the home page's look: planning
// where the water goes, the Huntington Beach job day by day, why the old roof comes off, the edges up close, the white surface and what sets the price.
// components/flat-replacement/; words in data/pages/flatReplacement.js; title, description, H1, intro, story and FAQs in data/services/flat.js.
const page = findService(FLAT, 'replacement');
const crumbs = serviceCrumbs(FLAT, page);
const path = crumbs.at(-1).href;

export const metadata = serviceMetadata(FLAT, 'replacement');

const schema = pageJsonLd({
  path,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: FLAT.label },
  faqs: page.faqs,
  image: page.image,
});

export default async function FlatRoofReplacementPage() {
  const work = projectsShownOn(path);
  return (
    <main id="top" className="home-page showcase no-rhythm flat-replacement">
      <JsonLd data={schema} />
      <ServiceQhHero page={page} crumbs={crumbs} offer="home" visual={false} />
      <TrustLogos />
      <WaterPlan />
      <FnOverview story={page.story} />
      <JobDays />
      <FnOver />
      <FnDetails />
      <FnSurface />
      <FnPrice />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      {work.projects.length > 0 && <ProjectShow projects={work.projects} heading={projectsHeading(page.keyword, work.exact) || 'Flat roofs we have worked on'} />}
      <RsAreas areas={FLAT_REPLACEMENT.areas}>
        <div className="cm-near">{nearYou(page.keyword, 'home').paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}</div>
      </RsAreas>
      <LatestArticles posts={await articlesFor(path)} heading="Related Roofing Articles" />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck />
      <FinalCta {...(page.final || closingCta(page.keyword))} />
    </main>
  );
}
