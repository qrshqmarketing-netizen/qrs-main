import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import { FirstHour, Rescue, StormTarp } from '@/components/emergency/Emergency';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import StudioProjects from '@/components/studio/StudioProjects';
import { relatedLinks, ServiceQhHero } from '@/components/templates/qhHeroes';
import { singleMetadata } from '@/components/templates/sectionPages';
import { EMERGENCY_ACTIONS, faqHeading, faqSub, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { EMERGENCY, singleCrumbs } from '@/data/content';
import { projectsShownOn } from '@/data/projectPages';
import { pageJsonLd } from '@/lib/structuredData';

// The Emergency Roof Repair page (words: EMERGENCY_ROOF_REPAIR in data/services/programs.js), in the home page's look with 3D scenes in place of the pictures
// (owner, December 28 2026): the storm and the tarp, the hour before the roofer arrives, and the visit. Sections: components/emergency/. Short on purpose
// ("no fluff sections"): after the scenes only projects, one row of reviews, six questions and the form. Calling comes first here: the red call button.
export const metadata = singleMetadata(EMERGENCY);

const { page, href } = EMERGENCY;
const crumbs = singleCrumbs(EMERGENCY);
const schema = pageJsonLd({
  path: href,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: 'Roof Repair' },
  faqs: page.faqs,
  image: page.image,
});

export default function EmergencyRoofRepairPage() {
  const work = projectsShownOn(href);
  return (
    <main id="top" className="home-page showcase no-rhythm roof-emergency">
      <JsonLd data={schema} />
      <ServiceQhHero page={page} crumbs={crumbs} offer="home" actions={EMERGENCY_ACTIONS} visual={<StormTarp caption="A tarp stops the water. Then the permanent repair, priced in writing." links={relatedLinks(page)} />} />
      <FirstHour story={page.story} />
      <Rescue story={page.story} />
      <StudioProjects projects={work.projects} heading={projectsHeading(page.keyword, work.exact)} />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck tone="white" offer="home" />
    </main>
  );
}
