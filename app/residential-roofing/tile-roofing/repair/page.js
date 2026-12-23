import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import '@/components/tile-repair/TileRepair.css';
import StepTest from '@/components/tile-repair/StepTest';
import TileLifter from '@/components/tile-repair/TileLifter';
import { TpChoose, TpJoin, TpMatch, TpOverview, TpSteps } from '@/components/tile-repair/TileRepairSections';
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
import { findService, serviceCrumbs, TILE } from '@/data/content';
import { TILE_REPAIR } from '@/data/pages/tileRepair';
import { projectsShownOn } from '@/data/projectPages';
import { diagramFor } from '@/data/roofDiagrams';
import { BUSINESS } from '@/data/site';
import { articlesFor } from '@/lib/articles';
import { pageJsonLd } from '@/lib/structuredData';

// The Tile Roof Repair page (owner, December 24 2026: "layout and elements and components unique to this topic"), in the home page's look: is it the tile or
// the layer under it, where a footstep cracks a tile, which tile it is and how we match it, how a repair goes, where tile meets a flat roof, and four
// sizes of job. components/tile-repair/; words in data/pages/tileRepair.js; title, description, H1, intro, story, `about` and FAQs in data/services/tile.js.
const page = findService(TILE, 'repair');
const crumbs = serviceCrumbs(TILE, page);
const path = crumbs.at(-1).href;
// Not the 10-year workmanship warranty: it covers new roofs, not repairs
const heroNotes = ['Free roof evaluation', 'Photos before and after', 'Written price before any work', `CSLB #${BUSINESS.license}`];

export const metadata = serviceMetadata(TILE, 'repair');

const schema = pageJsonLd({
  path,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: TILE.label },
  faqs: page.faqs,
  image: page.image,
});

export default async function TileRoofRepairPage() {
  const work = projectsShownOn(path);
  return (
    <main id="top" className="home-page showcase no-rhythm tile-repair">
      <JsonLd data={schema} />
      <ServiceQhHero page={{ ...page, heroNotes }} crumbs={crumbs} offer="home" actions={REPAIR_ACTIONS} visual={false} />
      <TrustLogos />
      <TileLifter />
      <TpOverview story={page.story} />
      <StepTest />
      <TpMatch />
      <RoofDiagram diagram={diagramFor(path)} />
      <TpSteps />
      <TpJoin />
      <TpChoose />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      {work.projects.length > 0 && <ProjectShow projects={work.projects} heading={projectsHeading(page.keyword, work.exact) || 'Tile roofs we have worked on'} />}
      {/* The page's "specialists" section (`about`), with the places */}
      <RsAreas areas={{ ...TILE_REPAIR.areas, heading: page.about.heading }}>
        <div className="cm-near">{[...page.about.paragraphs, ...nearYou(page.keyword, 'home').paragraphs].map((p) => <p key={p}><Rich text={p} /></p>)}</div>
      </RsAreas>
      <LatestArticles posts={await articlesFor(path)} heading="Related Roofing Articles" />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck />
      <FinalCta {...(page.final || closingCta(page.keyword))} />
    </main>
  );
}
