import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import { HeroScene, RoofSystem } from '@/components/shingle/Shingle';
import { RunTheJob, StreetSide } from '@/components/tile-relay/TileRelay';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import StudioProjects from '@/components/studio/StudioProjects';
import { ServiceQhHero } from '@/components/templates/qhHeroes';
import { serviceMetadata } from '@/components/templates/sectionPages';
import { faqHeading, faqSub, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { findService, serviceCrumbs, TILE } from '@/data/content';
import { TILE_RELAY } from '@/data/pages/tileRelay';
import { projectsShownOn } from '@/data/projectPages';
import { pageJsonLd } from '@/lib/structuredData';

// The Tile Lift & Relay page (title, description, H1, intro, story and FAQs: data/services/tile.js; sections: data/pages/tileRelay.js), in the home page's look with
// live 3D scenes in place of its pictures (owner, December 29 2026): the layer swapped under floating tiles, repair / relay / new roof side by side, the whole job on
// a slider, and where matched tiles go.
const page = findService(TILE, 'lift-and-relay');
const crumbs = serviceCrumbs(TILE, page);
const path = crumbs.at(-1).href;

export const metadata = serviceMetadata(TILE, 'lift-and-relay');

const schema = pageJsonLd({
  path,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: TILE.label },
  faqs: page.faqs,
  image: page.image,
});

export default function TileLiftAndRelayPage() {
  const work = projectsShownOn(path);
  return (
    <main id="top" className="home-page showcase no-rhythm relay-page">
      <JsonLd data={schema} />
      <ServiceQhHero page={page} crumbs={crumbs} offer="home"
        visual={<HeroScene name="relayswap" state={0} what="the roof" line="Same tiles. New layer underneath." href="#run-the-job" link="Run the job yourself" />} />
      <RoofSystem system={TILE_RELAY.choice} overview={{ heading: page.story.lead }} scene="relaychoice" stay={[8000, 10500, 11500]} />
      <RunTheJob />
      <StreetSide />
      <StudioProjects projects={work.projects} heading={projectsHeading(page.keyword, work.exact)} />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck tone="white" offer="home" />
    </main>
  );
}
