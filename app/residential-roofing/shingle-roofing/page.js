import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import LeakRoof from '@/components/commercial/LeakRoof';
import { ColorFan, ColorStudio, RoofSystem, RoofServices } from '@/components/shingle/Shingle';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import StudioProjects from '@/components/studio/StudioProjects';
import { HubQhHero } from '@/components/templates/qhHeroes';
import { hubMetadata } from '@/components/templates/sectionPages';
import { faqHeading, faqSub, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { PROGRAMS } from '@/data/catalog';
import { cardFor, sectionCrumbs, serviceCards, SHINGLE } from '@/data/content';
import { projectsShownOn } from '@/data/projectPages';
import { diagramFor } from '@/data/roofDiagrams';
import { pageJsonLd } from '@/lib/structuredData';

// The Shingle Roofing page (words: the `hub` in data/services/shingle.js), in the home page's look with live 3D scenes in place of its pictures (owner, December 29
// 2026): the colors as a fan of samples, a home to try them on, the roof part by part, the services acted out on one home, and where a roof leaks.
export const metadata = hubMetadata(SHINGLE);

const { hub, href } = SHINGLE;
const crumbs = sectionCrumbs(SHINGLE);
const cards = [...serviceCards(SHINGLE), ...[PROGRAMS.inspection.href, PROGRAMS.plans.href].map(cardFor)];
const LINKS = ['See roof replacement', 'See roof repair', 'See new roofs', 'See the inspection', 'See the plans'];
const services = cards.map((c, i) => ({ title: c.title.replace(' Services ·', ' ·'), text: c.text.replace(' — ', ': '), href: c.href, link: LINKS[i] }));

export default function ShingleRoofingPage() {
  const work = projectsShownOn(href);
  const schema = pageJsonLd({
    path: href, title: hub.metaTitle, description: hub.metaDescription, type: 'CollectionPage', crumbs, faqs: hub.faqs, image: SHINGLE.image,
    service: { name: crumbs.at(-1).label, type: hub.keyword, catalog: cards.map((c) => ({ name: c.title, href: c.href })) },
  });
  return (
    <main id="top" className="home-page showcase no-rhythm shingle-page">
      <JsonLd data={schema} />
      <HubQhHero hub={hub} crumbs={crumbs} offer="home" image={SHINGLE.image} imageAlt={SHINGLE.imageAlt} cards={cards} visual={<ColorFan />} />
      <ColorStudio />
      <RoofSystem system={hub.system} overview={hub.overview} />
      <RoofServices cards={hub.cards} items={services} drawn={hub.system.drawn} />
      <LeakRoof diagram={diagramFor(href)} scene="homeleaks" id="sg-leaks" />
      <StudioProjects projects={work.projects} heading={projectsHeading(hub.keyword, work.exact)} />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <Faq heading={faqHeading(hub.keyword)} sub={faqSub(hub.keyword)} faqs={hub.faqs} cta={false} />
      <RoofCheck tone="white" offer="home" />
    </main>
  );
}
