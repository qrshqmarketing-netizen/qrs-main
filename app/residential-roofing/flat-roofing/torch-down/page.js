import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import { HeroScene, RoofSystem } from '@/components/shingle/Shingle';
import { CapSheets, FlameSpots } from '@/components/torch/Torch';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import StudioProjects from '@/components/studio/StudioProjects';
import { ServiceQhHero } from '@/components/templates/qhHeroes';
import { serviceMetadata } from '@/components/templates/sectionPages';
import { faqHeading, faqSub, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { findService, serviceCrumbs, FLAT } from '@/data/content';
import { TORCH_DOWN } from '@/data/pages/torchDown';
import { projectsShownOn } from '@/data/projectPages';
import { pageJsonLd } from '@/lib/structuredData';

// The Torch Down page (title, description, H1, intro, story and FAQs: data/services/flat.js; sections: data/pages/torchDown.js), in the home page's look with live 3D
// scenes in place of its pictures (owner, December 29 2026): the roll melting down, the four steps on one roof, flame or no flame, and white or darker.
const page = findService(FLAT, 'torch-down');
const crumbs = serviceCrumbs(FLAT, page);
const path = crumbs.at(-1).href;

export const metadata = serviceMetadata(FLAT, 'torch-down');

const schema = pageJsonLd({
  path,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: FLAT.label },
  faqs: page.faqs,
  image: page.image,
});

export default function TorchDownPage() {
  const work = projectsShownOn(path);
  return (
    <main id="top" className="home-page showcase no-rhythm torch-page">
      <JsonLd data={schema} />
      <ServiceQhHero page={page} crumbs={crumbs} offer="home"
        visual={<HeroScene name="torchroll" state={0} what="the torch" line="Every overlap melts into the next." href="#flame-or-not" link="Flame, or no flame?" />} />
      <RoofSystem system={TORCH_DOWN.job} overview={{ heading: page.story.lead }} scene="torchjob" stay={[10000, 9000, 12000, 12000]} />
      <FlameSpots />
      <CapSheets />
      <StudioProjects projects={work.projects} heading={projectsHeading(page.keyword, work.exact)} />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck tone="white" offer="home" />
    </main>
  );
}
