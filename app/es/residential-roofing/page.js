import FinalCta from '@/components/sections/FinalCta';
import Faq from '@/components/sections/Faq';
import RoofCheck from '@/components/sections/RoofCheck';
import { LeanAbout, LeanCards, LeanCredentials } from '@/components/templates/Lean';
import ProofBar from '@/components/sections/ProofBar';
import TrustLogos from '@/components/sections/TrustLogos';
import { QhAccount, QhFinder, QhHero, QhOffer, QhPosts, QhProjects, QhReviews, QhServices, QhStart, QhStory } from '@/components/home/QrsSections';
import HomeStreetPro from '@/components/home/HomeStreetPro';
import { HeroPhoto } from '@/components/templates/qhHeroes';
import JsonLd from '@/components/ui/JsonLd';
import { RESIDENTIAL, RESIDENTIAL_TYPES } from '@/data/catalog';
import { ES_RESIDENTIAL as page, ES_RESIDENTIAL_PATH as PATH } from '@/data/i18n/esResidential';
import { projectsShownOn } from '@/data/projectPages';
import { articlesFor } from '@/lib/articles';
import { LANGS, languagesFor } from '@/lib/lang';
import { openGraphBase, twitterBase } from '@/lib/seo';
import { pageJsonLd } from '@/lib/structuredData';

// Residential roofing in Spanish (Mexico) (owner, November 9 2026): the same page and sections as app/residential-roofing/page.js with the
// words from data/i18n/esResidential.js and `lang="es"` on the shared sections (their built-in words in data/i18n/es.js). The links lead to the
// English pages (the only versions), project names and article titles stay in English, and the reviews are the translated ones of the Spanish
// home page. hreflang both ways (languagesFor in lib/lang.js), and the header's EN/ES switch links the two.
const title = page.metaTitle;
const description = page.metaDescription;
import { BURBANK_PROJECT } from '@/data/pages/burbank-project';
// A real QRS job from a project page (owner, December 15 2026: no stand-in or AI house photos)
const HERO_IMAGE = BURBANK_PROJECT.image;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: PATH, languages: languagesFor(RESIDENTIAL.href) },
  openGraph: { ...openGraphBase, url: PATH, title, description, locale: 'es_MX' },
  twitter: { ...twitterBase, title, description },
};

const TYPES = RESIDENTIAL_TYPES.map((t) => {
  const es = page.types[t.href] || {};
  return { title: es.title || t.label, text: es.text || t.blurb, href: t.href, image: t.cardImage || t.image, caption: es.title || t.label };
});

const schema = pageJsonLd({
  path: PATH,
  title,
  description,
  type: 'CollectionPage',
  crumbs: page.crumbs,
  faqs: page.faqs.slice(0, 3),
  service: { name: page.hero.heading, type: page.keyword, catalog: TYPES.map((t) => ({ name: t.title, href: t.href })) },
  image: HERO_IMAGE,
  language: LANGS.es.code,
});

// Lean, as the English page (owner, December 15 2026: "update the es version"): still hero photo, company-first line and About, the roof
// types, credentials, three FAQs, the request form and the closing call
export default function SpanishResidentialRoofingPage() {
  return (
    <main id="top" className="lean" lang="es-MX">
      <JsonLd data={schema} />
      <div className="qh-scope">
        <QhHero lang="es" crumbs={page.crumbs} title={page.hero.heading} outcome={page.hero.outcome} text={page.lead} full checks={page.hero.highlights} visual={<HeroPhoto image={HERO_IMAGE} alt="Una casa en una ladera con techo nuevo de tejas asfálticas, hecho por QRS en Burbank" />} />
      </div>
      <TrustLogos lang="es" />
      <LeanAbout heading={page.overview.heading} paragraphs={[page.about]} image={HERO_IMAGE} imageAlt="Una casa en una ladera con techo nuevo de tejas asfálticas, hecho por QRS en Burbank" />
      <LeanCards lang="es" id="roof-types" heading={page.cards.heading} cards={TYPES} />
      <LeanCredentials lang="es" offer="home" />
      <Faq heading={page.faqHeading} sub={null} faqs={page.faqs.slice(0, 3)} cta={false} />
      <RoofCheck lang="es" tone="white" />
      <FinalCta lang="es" heading={page.final.heading} text={page.final.text} />
    </main>
  );
}
