import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import LeakRoof from '@/components/commercial/LeakRoof';
import LeakTracer from '@/components/repair/LeakTracer';
import RepairTest from '@/components/repair/RepairTest';
import { RrLasts, RrMenu, RrOverview, RrUrgency } from '@/components/repair/RepairSections';
import { ProjectShow } from '@/components/home/HomeApproach';
import { RsAreas } from '@/components/residential/ResidentialSections';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';
import LatestArticles from '@/components/sections/LatestArticles';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import TrustLogos from '@/components/sections/TrustLogos';
import { HubQhHero } from '@/components/templates/qhHeroes';
import { serviceHubMetadata } from '@/components/templates/sectionPages';
import { closingCta, faqHeading, faqSub, nearYou, REPAIR_ACTIONS, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import Rich from '@/components/ui/Rich';
import { HOME } from '@/data/catalog';
import { cardFor, REPAIR_HUB } from '@/data/content';
import { REPAIR_SECTIONS } from '@/data/pages/repairSections';
import { projectsShownOn } from '@/data/projectPages';
import { diagramFor } from '@/data/roofDiagrams';
import { BUSINESS } from '@/data/site';
import { articlesFor } from '@/lib/articles';
import { pageJsonLd } from '@/lib/structuredData';

// The Roof Repair page (owner, December 23 2026: "layout and elements and components unique to this topic"), in the home page's look: a leak tracer, how
// urgent it is, what broke and how we fix it, sealant vs. new flashing, and a repair-or-replace test, all with live 3D scenes (components/roof3d/) in
// place of photos. components/repair/; words in
// data/pages/repairSections.js and ROOF_REPAIR_HUB (data/services/serviceHubs.js). The hero has the "Leaking now? Call" button.
export const metadata = serviceHubMetadata(REPAIR_HUB);

const { hub, href, label, image, imageAlt } = REPAIR_HUB;
// Not the 10-year workmanship warranty: it covers new roofs, not repairs (the page's own FAQ)
const NOTES = ['Free roof evaluation', 'Photos before and after', 'Written price before any work', `CSLB #${BUSINESS.license}`];
const crumbs = [HOME, { label, href }];
const cards = REPAIR_HUB.cards.map(cardFor).filter(Boolean);
const schema = pageJsonLd({
  path: href,
  title: hub.metaTitle,
  description: hub.metaDescription,
  type: 'CollectionPage',
  crumbs,
  service: { name: label, type: hub.keyword, catalog: cards.map((c) => ({ name: c.title, href: c.href })) },
  faqs: hub.faqs,
  image,
});

export default async function RoofRepairPage() {
  const shown = projectsShownOn(href);
  return (
    <main id="top" className="home-page showcase no-rhythm roof-repair">
      <JsonLd data={schema} />
      <HubQhHero hub={{ ...hub, heroNotes: NOTES }} crumbs={crumbs} offer="home" actions={REPAIR_ACTIONS} image={image} imageAlt={imageAlt} visual={false} />
      <TrustLogos />
      <LeakTracer />
      <RrOverview overview={hub.overview} />
      <RrUrgency />
      <RrMenu />
      <LeakRoof diagram={diagramFor(href)} scene="homeleaks" id="rr-leaks" />
      <RrLasts />
      <RepairTest />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      {shown.projects.length > 0 && <ProjectShow projects={shown.projects} heading="Roofs we have worked on" />}
      <RsAreas areas={REPAIR_SECTIONS.areas}>
        <div className="cm-near">{nearYou(hub.keyword, 'home').paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}</div>
      </RsAreas>
      <LatestArticles posts={await articlesFor(href)} heading="Related Roofing Articles" />
      <Faq heading={faqHeading(hub.keyword)} sub={faqSub(hub.keyword)} faqs={hub.faqs} cta={false} />
      <RoofCheck />
      <FinalCta {...closingCta(hub.keyword)} />
    </main>
  );
}
