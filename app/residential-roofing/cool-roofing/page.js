import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import { CoolColors, PermitCheck } from '@/components/cool/Cool';
import { HeroScene, RoofSystem } from '@/components/shingle/Shingle';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import StudioProjects from '@/components/studio/StudioProjects';
import { ServiceQhHero } from '@/components/templates/qhHeroes';
import { singleMetadata } from '@/components/templates/sectionPages';
import { faqHeading, faqSub, projectsHeading, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { COOL, singleCrumbs } from '@/data/content';
import { COOL_PAGE } from '@/data/pages/coolRoofing';
import { projectsShownOn } from '@/data/projectPages';
import { pageJsonLd } from '@/lib/structuredData';

// The Cool Roofing page (title, description, H1, intro, story and FAQs: COOL_ROOFING in data/services/specialty.js; sections: data/pages/coolRoofing.js), in the
// home page's look with live 3D scenes in place of its pictures (owner, December 29 2026): a street through a heat camera, how a cool roof works, the eleven
// colors close up, and when the permit asks for one.
export const metadata = singleMetadata(COOL);

const { page, href } = COOL;
const crumbs = singleCrumbs(COOL);
const schema = pageJsonLd({
  path: href,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs,
  service: { name: page.title, type: page.keyword, category: 'Residential Roofing' },
  faqs: page.faqs,
  image: page.image,
});

export default function CoolRoofingPage() {
  const work = projectsShownOn(href);
  return (
    <main id="top" className="home-page showcase no-rhythm cool-page">
      <JsonLd data={schema} />
      <ServiceQhHero page={page} crumbs={crumbs} offer="home"
        visual={<HeroScene name="coolstreet" state={0} what="the street" line="Same sun. One cool roof." href="#cool-colors" link="See the colors" />} />
      <RoofSystem system={COOL_PAGE.how} overview={{ heading: COOL_PAGE.how.heading }} scene="coolhow" stay={[9500, 9500, 9500]} />
      <CoolColors />
      <PermitCheck />
      <StudioProjects projects={work.projects} heading={projectsHeading(page.keyword, work.exact)} />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <Faq heading={faqHeading(page.keyword)} sub={faqSub(page.keyword)} faqs={page.faqs} cta={false} />
      <RoofCheck tone="white" offer="home" />
    </main>
  );
}
