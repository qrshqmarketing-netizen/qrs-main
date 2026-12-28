import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import { Board, Collection, CommunitySurvey } from '@/components/hoa/Hoa';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import StudioProjects from '@/components/studio/StudioProjects';
import { relatedLinks, ServiceQhHero } from '@/components/templates/qhHeroes';
import { singleMetadata } from '@/components/templates/sectionPages';
import { faqHeading, faqSub, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { HOA, singleCrumbs } from '@/data/content';
import { projectsShownOn } from '@/data/projectPages';
import { pageJsonLd } from '@/lib/structuredData';

// The HOA & Multi-Family page (words: HOA_MULTI_FAMILY in data/services/specialty.js), in the home page's look with 3D scenes in place of the pictures
// (owner, December 28 2026): one community whose every roof gets its own answer, why those roofs age differently, and the work with a board. Sections:
// components/hoa/. Short on purpose ("no more fluff sections"): after the scenes only projects, one row of reviews, five questions and the form. The offer is
// the commercial one: a roofer-led roof survey, never called free.
export const metadata = singleMetadata(HOA);

const { page, href } = HOA;
const crumbs = singleCrumbs(HOA);
const schema = pageJsonLd({
  path: href,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: 'Residential Roofing' },
  faqs: page.faqs,
  image: page.image,
});

export default function HoaMultiFamilyPage() {
  const work = projectsShownOn(href);
  return (
    <main id="top" className="home-page showcase no-rhythm roof-hoa">
      <JsonLd data={schema} />
      <ServiceQhHero page={page} crumbs={crumbs} offer="commercial" visual={<CommunitySurvey caption="Every roof gets its own answer: maintain, repair or replace." links={relatedLinks(page)} />} />
      <Collection story={page.story} />
      <Board story={page.story} />
      <StudioProjects projects={work.projects} heading={projectsHeading(page.keyword, work.exact)} />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck tone="white" offer="commercial" />
    </main>
  );
}
