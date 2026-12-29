import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import { HeroScene, RoofServices, RoofSystem } from '@/components/shingle/Shingle';
import TileLooks from '@/components/tile/Tile';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import StudioProjects from '@/components/studio/StudioProjects';
import { HubQhHero } from '@/components/templates/qhHeroes';
import { hubMetadata } from '@/components/templates/sectionPages';
import { faqHeading, faqSub, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { PROGRAMS } from '@/data/catalog';
import { cardFor, sectionCrumbs, serviceCards, TILE } from '@/data/content';
import { projectsShownOn } from '@/data/projectPages';
import { pageJsonLd } from '@/lib/structuredData';

// The Tile Roofing page (words: the `hub` in data/services/tile.js and data/tileLooks.js), in the home page's look with live 3D scenes in place of its pictures
// (owner, December 29 2026): a roof that lifts to show what is under it, four tiles to try on a home, the roof part by part, and the services acted out.
export const metadata = hubMetadata(TILE);

const { hub, href } = TILE;
const crumbs = sectionCrumbs(TILE);
const cards = [...serviceCards(TILE), ...[PROGRAMS.inspection.href, PROGRAMS.plans.href].map(cardFor)];
// The scene acts these out in this order (components/roof3d/tilejobs.js); concrete and slate are in "Try a tile on the house"
const JOBS = [['repair', 'See tile repair'], ['lift-and-relay', 'See lift & relay'], ['replacement', 'See tile replacement'], ['roof-inspection', 'See the inspection'], ['roof-maintenance-plans', 'See the plans']];
const services = JOBS.map(([slug, link]) => { const c = cards.find((x) => x.href.endsWith(`/${slug}/`)); return { title: c.title.replace(' Services ·', ' ·'), text: c.text.replace(' — ', ': '), href: c.href, link }; });

export default function TileRoofingPage() {
  const work = projectsShownOn(href);
  const schema = pageJsonLd({
    path: href, title: hub.metaTitle, description: hub.metaDescription, type: 'CollectionPage', crumbs, faqs: hub.faqs, image: TILE.image,
    service: { name: crumbs.at(-1).label, type: hub.keyword, catalog: cards.map((c) => ({ name: c.title, href: c.href })) },
  });
  return (
    <main id="top" className="home-page showcase no-rhythm tile-page">
      <JsonLd data={schema} />
      <HubQhHero hub={hub} crumbs={crumbs} offer="home" image={TILE.image} imageAlt={TILE.imageAlt} cards={cards}
        visual={<HeroScene name="tilelift" state={0} what="the roof" line="What’s under the tile keeps you dry" href="#tile-looks" link="Try four tiles on a home" />} />
      <TileLooks />
      <RoofSystem system={hub.system} overview={hub.overview} scene="tilesystem" />
      <RoofServices cards={hub.cards} items={services} drawn={hub.system.drawn} scene="tilejobs" stay={[8000, 15000, 12000, 12000, 12000]} />
      <StudioProjects projects={work.projects} heading={projectsHeading(hub.keyword, work.exact)} />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <Faq heading={faqHeading(hub.keyword)} sub={faqSub(hub.keyword)} faqs={hub.faqs} cta={false} />
      <RoofCheck tone="white" offer="home" />
    </main>
  );
}
