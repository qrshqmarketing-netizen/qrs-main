import CarePlanPricing from '@/components/sections/CarePlanPricing';
import { companyFirst } from '@/data/companyFirst';
import { LeanCredentials } from '@/components/templates/Lean';
import { HeroPhoto } from '@/components/templates/qhHeroes';
import Faq from '@/components/sections/Faq';
import LatestArticles from '@/components/sections/LatestArticles';
import FeatureBand from '@/components/sections/FeatureBand';
import FinalCta from '@/components/sections/FinalCta';
import ProofBar from '@/components/sections/ProofBar';
import TrustLogos from '@/components/sections/TrustLogos';
import { QhHero, QhSeasonDial } from '@/components/home/QrsSections';
import '@/components/home/QrsHome.css';
import { SvcReviews, SvcTrust } from '@/components/svc/SvcSections';
import PlanScope from '@/components/sections/PlanScope';
import ProcessSteps from '@/components/sections/ProcessSteps';
import RoofCheck from '@/components/sections/RoofCheck';
import ValueGrid from '@/components/sections/ValueGrid';
import JsonLd from '@/components/ui/JsonLd';
import { HOME, PROGRAMS } from '@/data/catalog';
import { CARE_PLAN as page } from '@/data/pages/carePlan';
import { articlesFor } from '@/lib/articles';
import { heroOutcome } from '@/data/heroOutcomes';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';
import { searchHeading } from '@/lib/headings';

// The Roof Care Plan (content in data/pages/carePlan.js): three priced maintenance tiers with an
// interactive size-based pricing table (components/sections/CarePlanPricing.jsx).
const LINK = PROGRAMS.plans;

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: LINK.href });

const CRUMBS = [HOME, { label: LINK.label, href: LINK.href }];
const schema = pageJsonLd({ path: LINK.href, title: page.metaTitle, description: page.metaDescription, crumbs: CRUMBS, faqs: page.faqs.slice(0, 3), image: page.image });

export default async function RoofMaintenancePlansPage() {
  return (
    // Layout (owner, October 29 2026): the service pages' gradient hero with the WebGL roof frame, credibility and review cards (components/svc/);
    // the plan's own sections (pricing, scope, schedule, tune-up, member benefits) stay as they were
    <main id="top" className="lean">
      <JsonLd data={schema} />
      {/* The new-theme hero (owner, November 10 2026) on the earlier layout and content */}
      <div className="qh-scope">
        <QhHero
          crumbs={CRUMBS}
          title={searchHeading(page.hero.heading)}
          outcome={heroOutcome(PROGRAMS.plans.href)}
          text={companyFirst(LINK.href)?.lead || page.hero.intro}
          full
          checks={page.hero.highlights}
          badges
          visual={<HeroPhoto image={page.image} alt={page.imageAlt || ''} />}
        />
      </div>
      {/* Lean (owner, December 15 2026): logos, the price, what each visit covers, the one-time tune-up, credentials, three FAQs, the form.
          "What goes wrong", the visit-by-roof-type grid, the schedule, member benefits, reviews and articles are no longer on this page. */}
      <TrustLogos />
      <CarePlanPricing />
      <PlanScope />
      <FeatureBand {...page.tuneUp} tone="light" />
      <LeanCredentials offer="home" />
      <Faq heading="Roof Care Plan FAQs" sub={null} faqs={page.faqs.slice(0, 3)} cta={false} />
      <RoofCheck />
      <FinalCta heading={page.final.heading} text={page.final.text} />
    </main>
  );
}
