import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import '@/components/tile-replacement/TileReplacement.css';
import RoofScale from '@/components/tile-replacement/RoofScale';
import { TnJob, TnKeep, TnOverview } from '@/components/tile-replacement/TileReplacementSections';
import TileStudio from '@/components/tile-replacement/TileStudio';
import { ProjectShow } from '@/components/home/HomeApproach';

import Faq from '@/components/sections/Faq';

import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import RoofDiagram from '@/components/sections/RoofDiagram';

import { ServiceQhHero } from '@/components/templates/qhHeroes';
import { serviceMetadata } from '@/components/templates/sectionPages';
import { faqHeading, faqSub, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';

import { findService, serviceCrumbs, TILE } from '@/data/content';

import { projectsShownOn } from '@/data/projectPages';
import { diagramFor } from '@/data/roofDiagrams';

import { pageJsonLd } from '@/lib/structuredData';

// The Tile Roof Replacement page (owner, December 24 2026: "layout and elements and components unique to this topic"), in the home page's look: a scale for
// the weight of the new roof, relay or new tile, a tile to try on, the Mid-Wilshire job and four questions for any tile roofer.
// components/tile-replacement/; words in data/pages/tileReplacement.js; title, description, H1, intro, story and FAQs in data/services/tile.js.
const page = findService(TILE, 'replacement');
const crumbs = serviceCrumbs(TILE, page);
const path = crumbs.at(-1).href;

export const metadata = serviceMetadata(TILE, 'replacement');

const schema = pageJsonLd({
  path,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: TILE.label },
  faqs: page.faqs,
  image: page.image,
});

export default async function TileRoofReplacementPage() {
  const work = projectsShownOn(path);
  return (
    <main id="top" className="home-page showcase no-rhythm tile-replacement">
      <JsonLd data={schema} />
      <ServiceQhHero page={page} crumbs={crumbs} offer="home" visual={false} />
      <RoofScale />
      <TnOverview story={page.story} />
      <TnKeep />
      <TileStudio />
      <TnJob />
      <RoofDiagram diagram={diagramFor(path)} />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      {work.projects.length > 0 && <ProjectShow projects={work.projects} heading={projectsHeading(page.keyword, work.exact) || 'Tile roofs we have worked on'} />}
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck />
    </main>
  );
}
