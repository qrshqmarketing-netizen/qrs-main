import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import { HeroScene, RoofSystem } from '@/components/shingle/Shingle';
import { AroundYourDay, Verdict } from '@/components/creplace/CommercialReplacement';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import StudioProjects from '@/components/studio/StudioProjects';
import { ServiceQhHero } from '@/components/templates/qhHeroes';
import { serviceMetadata } from '@/components/templates/sectionPages';
import { faqHeading, faqSub, projectsHeading } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { findService, serviceCrumbs, COMMERCIAL } from '@/data/content';
import { COMMERCIAL_REPLACEMENT } from '@/data/pages/commercialReplacement';
import { projectsShownOn } from '@/data/projectPages';
import { pageJsonLd } from '@/lib/structuredData';

// The Commercial Roof Replacement page (title, description, H1, intro, story, about and FAQs: data/services/commercialServices.js; sections:
// data/pages/commercialReplacement.js), in the home page's look with live 3D scenes in place of its pictures (owner, December 29 2026): a store open under its new
// roof, the four steps, what the survey tells you and the work around your day. The offer is the roofer-led roof survey, never called free.
const page = findService(COMMERCIAL, 'replacement');
const crumbs = serviceCrumbs(COMMERCIAL, page);
const path = crumbs.at(-1).href;

export const metadata = serviceMetadata(COMMERCIAL, 'replacement');

const schema = pageJsonLd({
  path,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: COMMERCIAL.label },
  faqs: page.faqs,
  image: page.image,
});

export default function CommercialReplacementPage() {
  const work = projectsShownOn(path);
  return (
    <main id="top" className="home-page showcase no-rhythm creplace-page">
      <JsonLd data={schema} />
      <ServiceQhHero page={page} crumbs={crumbs} offer="commercial"
        visual={<HeroScene name="cropen" state={0} what="the store" line="Open below. New roof above." href="#keep-running" link="What has to keep running?" />} />
      <RoofSystem system={COMMERCIAL_REPLACEMENT.job} overview={{ heading: page.story.lead }} scene="crjob" stay={[10000, 12000, 14000, 11000]} />
      <Verdict />
      <AroundYourDay />
      <StudioProjects projects={work.projects} heading={projectsHeading(page.keyword, work.exact)} />
      <ReviewMarquee singleRow heading={page.reviewsHeading} />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck tone="white" offer="commercial" />
    </main>
  );
}
