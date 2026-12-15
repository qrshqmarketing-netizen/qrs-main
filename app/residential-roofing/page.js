import Faq from '@/components/sections/Faq';
import LatestArticles from '@/components/sections/LatestArticles';
import FinalCta from '@/components/sections/FinalCta';
import ProofBar from '@/components/sections/ProofBar';
import TrustLogos from '@/components/sections/TrustLogos';
import ServiceFinder from '@/components/sections/ServiceFinder';
import StudioProjects from '@/components/studio/StudioProjects';
import { QhHero } from '@/components/home/QrsSections';
import HomeStreetPro from '@/components/home/HomeStreetPro';
import '@/components/home/QrsHome.css';
import { HERO_ANNOTATIONS } from '@/data/site';
import { languagesFor } from '@/lib/lang';
import { SvcCardGrid, SvcIntro, SvcOffer, SvcReviews, SvcTrust } from '@/components/svc/SvcSections';
import { projectsShownOn } from '@/data/projectPages';
import { closingCta } from '@/components/templates/shared';
import { HeroPhoto } from '@/components/templates/qhHeroes';
import { companyFirst } from '@/data/companyFirst';
import JsonLd from '@/components/ui/JsonLd';
import { HOME, RESIDENTIAL, RESIDENTIAL_TYPES, typeCard } from '@/data/catalog';
import { RESIDENTIAL_PAGE as page } from '@/data/pages/residential';
import { heroOutcome } from '@/data/heroOutcomes';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';
import { articlesFor } from '@/lib/articles';
import { LeanAbout, LeanCards, LeanCredentials } from '@/components/templates/Lean';
import { voiceLine } from '@/components/templates/shared';
import { faqHeading } from '@/components/templates/shared';

const base = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: RESIDENTIAL.href });
export const metadata = { ...base, alternates: { ...base.alternates, languages: languagesFor(RESIDENTIAL.href) } }; // the Spanish page is /es/residential-roofing/

const CRUMBS = [HOME, RESIDENTIAL];
import { BURBANK_PROJECT } from '@/data/pages/burbank-project';
// A real QRS job from a project page (owner, December 15 2026: no stand-in or AI house photos)
const HERO_IMAGE = BURBANK_PROJECT.image;

const TYPES = RESIDENTIAL_TYPES.map((t) => ({ title: t.label, text: t.blurb, href: t.href, image: t.cardImage || t.image, caption: t.label }));

const schema = pageJsonLd({
  path: RESIDENTIAL.href,
  title: page.metaTitle,
  description: page.metaDescription,
  type: 'CollectionPage',
  crumbs: CRUMBS,
  faqs: page.faqs.slice(0, 3),
  service: { name: RESIDENTIAL.label, type: page.keyword, catalog: RESIDENTIAL_TYPES.map((t) => ({ name: t.label, href: t.href })) },
  image: HERO_IMAGE,
});

// Residential hub: every roof type, then every service by roof type (content in data/pages/residential.js). Layout (owner, October 29 2026):
// the service pages' design after remote.com (components/svc/): gradient hero with the WebGL roof frame, the proof strip, the overview, the
// roof types as photo cards, the service finder, credibility with numbers, the written-price offer, projects, review cards, articles, FAQ,
// the request form and the closing call to action.
export default async function ResidentialRoofingPage() {
  return (
    <main id="top" className="lean">
      <JsonLd data={schema} />
      {/* The new-theme hero (owner, November 10 2026) on the earlier layout and content */}
      <div className="qh-scope">
        <QhHero path="/residential-roofing/" crumbs={CRUMBS} title={page.hero.heading} outcome={heroOutcome(RESIDENTIAL.href)} text={companyFirst(RESIDENTIAL.href).lead} full checks={page.hero.highlights || HERO_ANNOTATIONS.home} visual={<HeroPhoto image={HERO_IMAGE} alt="A hillside home re-roofed in architectural shingles by QRS" />} badges />
      </div>
      {/* Lean (owner, December 15 2026: "shortened but optimized … remove fluff"): logos, about, the roof types, credentials, three FAQs,
          the request form and the closing call. The service finder, offer, projects, reviews and articles are no longer on this page. */}
      <TrustLogos />
      <LeanAbout heading="Residential Roofing You Can Count On" paragraphs={[companyFirst(RESIDENTIAL.href).about, voiceLine()]} image={HERO_IMAGE} imageAlt="A hillside home re-roofed in architectural shingles by QRS" />
      <LeanCards id="roof-types" heading={page.cards.heading} cards={RESIDENTIAL_TYPES.map(typeCard)} />
      <LeanCredentials offer="home" />
      <Faq heading={faqHeading(page.keyword)} sub={null} faqs={page.faqs.slice(0, 3)} cta={false} />
      <FinalCta {...closingCta(page.keyword)} />
    </main>
  );
}
