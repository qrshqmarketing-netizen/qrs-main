import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import '@/components/shingle-replacement/ShingleReplacement.css';
import AtticAir from '@/components/shingle-replacement/AtticAir';
import HouseColors from '@/components/shingle-replacement/HouseColors';
import QuoteCheck from '@/components/shingle-replacement/QuoteCheck';
import { SxHidden, SxKinds, SxOverview } from '@/components/shingle-replacement/ShingleReplacementSections';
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
import { findService, serviceCrumbs, SHINGLE } from '@/data/content';
import { SHINGLE_REPLACEMENT } from '@/data/pages/shingleReplacement';
import { projectsShownOn } from '@/data/projectPages';
import { articlesFor } from '@/lib/articles';
import { pageJsonLd } from '@/lib/structuredData';

// The Shingle Roof Replacement page (owner, December 24 2026: "layout and elements and components unique to this topic"), in the home page's look: wall
// color to roof color, the parts that get covered, an attic that has to breathe, a check for any roofer's quote and the two kinds of shingle.
// components/shingle-replacement/; words in data/pages/shingleReplacement.js; title, description, H1, intro, story, `about` and FAQs in
// data/services/shingle.js.
const page = findService(SHINGLE, 'replacement');
const crumbs = serviceCrumbs(SHINGLE, page);
const path = crumbs.at(-1).href;

export const metadata = serviceMetadata(SHINGLE, 'replacement');

const schema = pageJsonLd({
  path,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: SHINGLE.label },
  faqs: page.faqs,
  image: page.image,
});

export default async function ShingleRoofReplacementPage() {
  const work = projectsShownOn(path);
  return (
    <main id="top" className="home-page showcase no-rhythm shingle-replacement">
      <JsonLd data={schema} />
      <ServiceQhHero page={page} crumbs={crumbs} offer="home" visual={false} />
      <TrustLogos />
      <HouseColors />
      <SxOverview story={page.story} />
      <SxHidden />
      <AtticAir />
      <QuoteCheck />
      <SxKinds />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      {work.projects.length > 0 && <ProjectShow projects={work.projects} heading={projectsHeading(page.keyword, work.exact) || 'Shingle roofs we have replaced'} />}
      {/* The page's supporting section (`about`), with the places */}
      <RsAreas areas={{ ...SHINGLE_REPLACEMENT.areas, heading: page.about.heading }}>
        <div className="cm-near">{[...page.about.paragraphs, ...nearYou(page.keyword, 'home').paragraphs].map((p) => <p key={p}><Rich text={p} /></p>)}</div>
      </RsAreas>
      <LatestArticles posts={await articlesFor(path)} heading="Related Roofing Articles" />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck />
      <FinalCta {...(page.final || closingCta(page.keyword))} />
    </main>
  );
}
