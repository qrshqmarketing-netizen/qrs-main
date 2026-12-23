import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import '@/components/shingle-repair/ShingleRepair.css';
import { SfChoose, SfMatch, SfOverview, SfWind } from '@/components/shingle-repair/ShingleRepairSections';
import ShingleSpotter from '@/components/shingle-repair/ShingleSpotter';
import ShingleSwap from '@/components/shingle-repair/ShingleSwap';
import { ProjectShow } from '@/components/home/HomeApproach';
import { RsAreas } from '@/components/residential/ResidentialSections';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';
import LatestArticles from '@/components/sections/LatestArticles';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import RoofDiagram from '@/components/sections/RoofDiagram';
import TrustLogos from '@/components/sections/TrustLogos';
import { ServiceQhHero } from '@/components/templates/qhHeroes';
import { serviceMetadata } from '@/components/templates/sectionPages';
import { closingCta, faqHeading, faqSub, nearYou, projectsHeading, REPAIR_ACTIONS, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import Rich from '@/components/ui/Rich';
import { findService, serviceCrumbs, SHINGLE } from '@/data/content';
import { SHINGLE_REPAIR } from '@/data/pages/shingleRepair';
import { projectsShownOn } from '@/data/projectPages';
import { diagramFor } from '@/data/roofDiagrams';
import { BUSINESS } from '@/data/site';
import { articlesFor } from '@/lib/articles';
import { pageJsonLd } from '@/lib/structuredData';

// The Shingle Roof Repair page (owner, December 24 2026: "layout and elements and components unique to this topic"), in the home page's look: what the
// shingle looks like and how far it has spread, one shingle replaced step by step, whether it will match, what to check after wind, and tune-up, repair
// or new roof. components/shingle-repair/; words in data/pages/shingleRepair.js; title, description, H1, intro, story and FAQs in data/services/shingle.js.
const page = findService(SHINGLE, 'repair');
const crumbs = serviceCrumbs(SHINGLE, page);
const path = crumbs.at(-1).href;
// Not the 10-year workmanship warranty: it covers new roofs, not repairs
const heroNotes = ['Free roof evaluation', 'Photos before and after', 'Written price before any work', `CSLB #${BUSINESS.license}`];

export const metadata = serviceMetadata(SHINGLE, 'repair');

const schema = pageJsonLd({
  path,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: SHINGLE.label },
  faqs: page.faqs,
  image: page.image,
});

export default async function ShingleRoofRepairPage() {
  const work = projectsShownOn(path);
  return (
    <main id="top" className="home-page showcase no-rhythm shingle-repair">
      <JsonLd data={schema} />
      <ServiceQhHero page={{ ...page, heroNotes }} crumbs={crumbs} offer="home" actions={REPAIR_ACTIONS} visual={false} />
      <TrustLogos />
      <ShingleSpotter />
      <SfOverview story={page.story} />
      <ShingleSwap />
      <SfMatch />
      <RoofDiagram diagram={diagramFor(path)} />
      <SfWind />
      <SfChoose />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      {work.projects.length > 0 && <ProjectShow projects={work.projects} heading={projectsHeading(page.keyword, work.exact) || 'Shingle roofs we have worked on'} />}
      <RsAreas areas={SHINGLE_REPAIR.areas}>
        <div className="cm-near">{nearYou(page.keyword, 'home').paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}</div>
      </RsAreas>
      <LatestArticles posts={await articlesFor(path)} heading="Related Roofing Articles" />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck />
      <FinalCta {...(page.final || closingCta(page.keyword))} />
    </main>
  );
}
