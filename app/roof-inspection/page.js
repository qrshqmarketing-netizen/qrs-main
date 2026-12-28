import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import { DroneScan, InspectionVisit, RoofChecks } from '@/components/inspection/Inspection';
import LeakRoof from '@/components/commercial/LeakRoof';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import StudioProjects from '@/components/studio/StudioProjects';
import { relatedLinks, ServiceQhHero } from '@/components/templates/qhHeroes';
import { singleMetadata } from '@/components/templates/sectionPages';
import { faqHeading, faqSub, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { INSPECTION, singleCrumbs } from '@/data/content';
import { projectsShownOn } from '@/data/projectPages';
import { diagramFor } from '@/data/roofDiagrams';
import { pageJsonLd } from '@/lib/structuredData';

// The Roof Inspection page (one page for shingle, tile and flat roofs; words: ROOF_INSPECTION in data/services/programs.js), in the home page's look with
// 3D scenes in place of the drawings and the photo (owner, December 28 2026): the drone round a home, where roofs leak, a magnifier on three roofs and the visit
// step by step. Sections: components/inspection/. Kept short on purpose (owner, the same day: "remove the fluff … keep the new 3d sections"): after the scenes only
// projects, one row of reviews, five questions and the form.
export const metadata = singleMetadata(INSPECTION);

const { page, href } = INSPECTION;
const crumbs = singleCrumbs(INSPECTION);
const schema = pageJsonLd({
  path: href,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: 'Roof Services' },
  faqs: page.faqs,
  image: page.image,
});
const KINDS = [{ kind: 'shingle' }, { kind: 'tile', tone: 'rs-answers own-band', turn: true }, { kind: 'flat', tone: 'rs-gray' }]; // in the order of page.sections

export default function RoofInspectionPage() {
  const work = projectsShownOn(href);
  return (
    <main id="top" className="home-page showcase no-rhythm roof-inspection">
      <JsonLd data={schema} />
      <ServiceQhHero page={page} crumbs={crumbs} offer="home" visual={<DroneScan caption="Drone footage, every finding photographed, one next step." links={relatedLinks(page)} />} />
      <LeakRoof diagram={diagramFor(href)} scene="homeleaks" id="ri-leaks" />
      {page.sections.map((s, i) => <RoofChecks section={s} key={s.id} {...KINDS[i]} />)}
      <InspectionVisit process={page.process} drawn={page.drawn} />
      <StudioProjects projects={work.projects} heading={projectsHeading(page.keyword, work.exact)} />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck tone="white" offer="home" />
    </main>
  );
}
