import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import '@/components/flat-repair/FlatRepair.css';
import { FrBackfire, FrChoose, FrFlaws, FrOverview, FrSmall, FrWall } from '@/components/flat-repair/FlatRepairSections';
import PuddleTest from '@/components/flat-repair/PuddleTest';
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
import { findService, serviceCrumbs, FLAT } from '@/data/content';
import { FLAT_REPAIR } from '@/data/pages/flatRepair';
import { projectsShownOn } from '@/data/projectPages';
import { diagramFor } from '@/data/roofDiagrams';
import { BUSINESS } from '@/data/site';
import { articlesFor } from '@/lib/articles';
import { pageJsonLd } from '@/lib/structuredData';

// The Flat Roof Repair page (owner, December 24 2026: "layout and elements and components unique to this topic"), in the home page's look: how long the
// puddle stays and where, four surface troubles, roof or wall, quick fixes that backfire, the small flat roofs, and patch or replace.
// components/flat-repair/; words in data/pages/flatRepair.js; title, description, H1, intro, story and FAQs in data/services/flat.js.
const page = findService(FLAT, 'repair');
const crumbs = serviceCrumbs(FLAT, page);
const path = crumbs.at(-1).href;
// Not the 10-year workmanship warranty: it covers new roofs, not repairs
const heroNotes = ['Free roof evaluation', 'Photos before and after', 'Written price before any work', `CSLB #${BUSINESS.license}`];

export const metadata = serviceMetadata(FLAT, 'repair');

const schema = pageJsonLd({
  path,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: FLAT.label },
  faqs: page.faqs,
  image: page.image,
});

export default async function FlatRoofRepairPage() {
  const work = projectsShownOn(path);
  return (
    <main id="top" className="home-page showcase no-rhythm flat-repair">
      <JsonLd data={schema} />
      <ServiceQhHero page={{ ...page, heroNotes }} crumbs={crumbs} offer="home" actions={REPAIR_ACTIONS} visual={false} />
      <TrustLogos />
      <PuddleTest />
      <FrOverview story={page.story} />
      <FrFlaws />
      <RoofDiagram diagram={diagramFor(path)} />
      <FrWall />
      <FrBackfire />
      <FrSmall />
      <FrChoose />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      {work.projects.length > 0 && <ProjectShow projects={work.projects} heading={projectsHeading(page.keyword, work.exact) || 'Flat roofs we have worked on'} />}
      <RsAreas areas={FLAT_REPAIR.areas}>
        <div className="cm-near">{nearYou(page.keyword, 'home').paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}</div>
      </RsAreas>
      <LatestArticles posts={await articlesFor(path)} heading="Related Roofing Articles" />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck />
      <FinalCta {...(page.final || closingCta(page.keyword))} />
    </main>
  );
}
