import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import { HeroScene, RoofServices, RoofSystem } from '@/components/shingle/Shingle';
import FlatPlaces from '@/components/flat/Flat';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import StudioProjects from '@/components/studio/StudioProjects';
import { HubQhHero } from '@/components/templates/qhHeroes';
import { hubMetadata } from '@/components/templates/sectionPages';
import { faqHeading, faqSub, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { PROGRAMS } from '@/data/catalog';
import { cardFor, sectionCrumbs, serviceCards, FLAT } from '@/data/content';
import { projectsShownOn } from '@/data/projectPages';
import { pageJsonLd } from '@/lib/structuredData';

// The Flat Roofing page (words: the `hub` in data/services/flat.js and data/flatPlaces.js), in the home page's look with live 3D scenes in place of its pictures
// (owner, December 29 2026): a flat roof in the rain, five homes whose roofs show where the water goes, the roof part by part, and the services acted out.
export const metadata = hubMetadata(FLAT);

const { hub, href } = FLAT;
const crumbs = sectionCrumbs(FLAT);
const cards = [...serviceCards(FLAT), ...[PROGRAMS.inspection.href, PROGRAMS.plans.href].map(cardFor)];
// The scene acts these out in this order (components/roof3d/flatjobs.js)
const JOBS = [['repair', 'See flat roof repair'], ['replacement', 'See flat roof replacement'], ['torch-down', 'See torch down'], ['installation', 'See new flat roofs'], ['roof-inspection', 'See the inspection'], ['roof-maintenance-plans', 'See the plans']];
const services = JOBS.map(([slug, link]) => { const c = { ...cards.find((x) => x.href.endsWith(`/${slug}/`)), ...hub.cardOverrides[slug] }; return { title: c.title.replace(' Services ·', ' ·'), text: c.text.replace(' — ', ': '), href: c.href, link }; });

export default function FlatRoofingPage() {
  const work = projectsShownOn(href);
  const schema = pageJsonLd({
    path: href, title: hub.metaTitle, description: hub.metaDescription, type: 'CollectionPage', crumbs, faqs: hub.faqs, image: FLAT.image,
    service: { name: crumbs.at(-1).label, type: hub.keyword, catalog: cards.map((c) => ({ name: c.title, href: c.href })) },
  });
  return (
    <main id="top" className="home-page showcase no-rhythm flat-page">
      <JsonLd data={schema} />
      <HubQhHero hub={hub} crumbs={crumbs} offer="home" image={FLAT.image} imageAlt={FLAT.imageAlt} cards={cards}
        visual={<HeroScene name="flatflow" state={0} what="the rain" line="Every drop needs a way off" href="#flat-places" link="See where yours goes" />} />
      <FlatPlaces />
      <RoofSystem system={hub.system} overview={hub.overview} scene="flatsystem" />
      <RoofServices cards={hub.cards} items={services} drawn={hub.system.drawn} scene="flatjobs" stay={[9000, 13000, 11000, 13000, 12000, 12000]} />
      <StudioProjects projects={work.projects} heading={projectsHeading(hub.keyword, work.exact)} />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <Faq heading={faqHeading(hub.keyword)} sub={faqSub(hub.keyword)} faqs={hub.faqs} cta={false} />
      <RoofCheck tone="white" offer="home" />
    </main>
  );
}
