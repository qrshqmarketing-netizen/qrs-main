import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import '@/components/commercial/Commercial.css';
import { MemberBenefits, PlanPicker, PlanRoofs, PlanVisit, TuneUp } from '@/components/care/Care';
import { QhHero } from '@/components/home/QrsSections';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import { HeroScene, RoofSystem } from '@/components/shingle/Shingle';
import { REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import { HOME, PROGRAMS } from '@/data/catalog';
import { heroOutcome } from '@/data/heroOutcomes';
import { CARE_PLAN as page } from '@/data/pages/carePlan';
import { searchHeading } from '@/lib/headings';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';

// The Roof Care Plan (words, prices and FAQs: data/pages/carePlan.js), in the home page's look with live 3D scenes in place of its pictures (owner, December 29
// 2026): the year round the home, what wears a roof out, a home that grows with the size picked for the prices, one visit in seven parts, the three kinds of roof
// and the one-time tune-up. Sections: components/care/Care.jsx.
const LINK = PROGRAMS.plans;

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: LINK.href });

const CRUMBS = [HOME, { label: LINK.label, href: LINK.href }];
const schema = pageJsonLd({ path: LINK.href, title: page.metaTitle, description: page.metaDescription, crumbs: CRUMBS, faqs: page.faqs, image: page.image });

export default function RoofMaintenancePlansPage() {
  return (
    <main id="top" className="home-page showcase no-rhythm care-page">
      <JsonLd data={schema} />
      <QhHero
        crumbs={CRUMBS}
        title={searchHeading(page.hero.heading)}
        outcome={heroOutcome(LINK.href)}
        text={page.hero.intro}
        checks={page.hero.highlights}
        visual={<HeroScene name="careyear" state={0} what="the year" line="Two visits, timed to the season." href="#plans" link="See plans and prices" />}
      />
      <RoofSystem system={page.wear} overview={{ heading: page.whatGoesWrong.heading }} scene="carewear" stay={9500} />
      <PlanPicker />
      <PlanVisit />
      <PlanRoofs />
      <TuneUp />
      <MemberBenefits />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <Faq heading="Roof Care Plan FAQs" sub="Straight answers about how the plan works." faqs={page.faqs} cta={false} />
      <RoofCheck tone="white" offer="home" />
    </main>
  );
}
