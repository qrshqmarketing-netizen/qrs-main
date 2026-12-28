import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import BuildingPlanner from '@/components/commercial/BuildingPlanner';
import LeakRoof from '@/components/commercial/LeakRoof';
import PhasePlan from '@/components/commercial/PhasePlan';
import { CmBids, CmOverview, CmPapers, CmPartner, CmServices } from '@/components/commercial/CommercialSections';
import { ProjectShow } from '@/components/home/HomeApproach';
import { RsAreas } from '@/components/residential/ResidentialSections';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';
import LatestArticles from '@/components/sections/LatestArticles';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import TrustLogos from '@/components/sections/TrustLogos';
import { HubQhHero } from '@/components/templates/qhHeroes';
import { hubMetadata } from '@/components/templates/sectionPages';
import { closingCta, faqHeading, faqSub, nearYou, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import Rich from '@/components/ui/Rich';
import { COMMERCIAL, sectionCrumbs, serviceCards, serviceTypeCards } from '@/data/content';
import { COMMERCIAL_SECTIONS } from '@/data/pages/commercialSections';
import { projectsShownOn } from '@/data/projectPages';
import { diagramFor } from '@/data/roofDiagrams';
import { articlesFor } from '@/lib/articles';
import { pageJsonLd } from '@/lib/structuredData';

// The Commercial Roofing page (owner, December 23 2026: "layout and elements and components unique to this topic"), in the home page's look: a building
// planner, the leak picture, a replacement stepped through section by section, the three papers a client can forward, services by what's going on, a bid
// checklist, projects, contractors and the offices. components/commercial/, live 3D scenes in components/roof3d/; words in data/pages/commercialSections.js and the `hub` object in
// data/services/commercial.js. The survey is never called free. The Spanish page (/es/commercial-roofing/) keeps its own layout.
export const metadata = hubMetadata(COMMERCIAL);

const { hub } = COMMERCIAL;
const crumbs = sectionCrumbs(COMMERCIAL);
const buildings = serviceCards(COMMERCIAL);
const schema = pageJsonLd({
  path: COMMERCIAL.href,
  title: hub.metaTitle,
  description: hub.metaDescription,
  type: 'CollectionPage',
  crumbs,
  service: { name: COMMERCIAL.label, type: hub.keyword, catalog: [...serviceTypeCards(COMMERCIAL), ...buildings].map((c) => ({ name: c.title, href: c.href })) },
  faqs: hub.faqs,
  image: COMMERCIAL.image,
});

export default async function CommercialRoofingPage() {
  return (
    <main id="top" className="home-page showcase no-rhythm commercial">
      <JsonLd data={schema} />
      <HubQhHero
        hub={hub}
        crumbs={crumbs}
        offer="commercial"
        image={COMMERCIAL.image}
        imageAlt={COMMERCIAL.imageAlt}
        cards={buildings}
        visual={false}
      />
      <TrustLogos />
      <BuildingPlanner />
      <CmOverview overview={hub.overview} />
      <CmServices />
      <LeakRoof diagram={diagramFor(COMMERCIAL.href)} />
      <PhasePlan />
      <CmPapers />
      <ProjectShow projects={projectsShownOn(COMMERCIAL.href).projects} heading="Commercial roofs we have replaced" />
      <CmBids />
      <CmPartner />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <RsAreas areas={COMMERCIAL_SECTIONS.areas}>
        <div className="cm-near">
          {[...hub.overview.paragraphs.slice(2), ...nearYou(hub.keyword, 'commercial').paragraphs.slice(0, 2)].map((p) => <p key={p}><Rich text={p} /></p>)}
        </div>
      </RsAreas>
      <LatestArticles posts={await articlesFor(COMMERCIAL.href)} heading="Related Roofing Articles" />
      <Faq heading={faqHeading(hub.keyword)} sub={faqSub(hub.keyword)} faqs={hub.faqs} cta={false} />
      <RoofCheck offer="commercial" />
      <FinalCta {...closingCta(hub.keyword, 'commercial')} />
    </main>
  );
}
