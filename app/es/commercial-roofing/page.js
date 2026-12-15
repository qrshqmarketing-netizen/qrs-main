import FinalCta from '@/components/sections/FinalCta';
import Faq from '@/components/sections/Faq';
import RoofCheck from '@/components/sections/RoofCheck';
import { LeanAbout, LeanCredentials, LeanIncludes } from '@/components/templates/Lean';
import { HeroPhoto } from '@/components/templates/qhHeroes';
import ProofBar from '@/components/sections/ProofBar';
import TrustLogos from '@/components/sections/TrustLogos';
import { QhAccount, QhBanner, QhHero, QhOffer, QhPoints, QhPosts, QhProjects, QhReviews, QhServices, QhStart, QhStory } from '@/components/home/QrsSections';
import CommercialSurveyPro from '@/components/home/premium/CommercialSurveyPro';
import JsonLd from '@/components/ui/JsonLd';
import { COMMERCIAL, serviceCards, serviceTypeCards } from '@/data/content';
import { CONTRACTORS_LINK } from '@/data/catalog';
import { ES_COMMERCIAL as page, ES_COMMERCIAL_PATH as PATH } from '@/data/i18n/esCommercial';
import { projectsShownOn } from '@/data/projectPages';
import { articlesFor } from '@/lib/articles';
import { LANGS, languagesFor } from '@/lib/lang';
import { openGraphBase, twitterBase } from '@/lib/seo';
import { pageJsonLd } from '@/lib/structuredData';

// Commercial roofing in Spanish (Mexico) (owner, November 12 2026): the same page and sections as /commercial-roofing/ (SectionHub, in the
// new theme) with the words from data/i18n/esCommercial.js and `lang="es"` on the shared sections (their built-in words in data/i18n/es.js and
// esHome.js). The links lead to the English pages (the only versions), project names and article titles stay in English, and the reviews are
// the translated ones of the Spanish home page. hreflang both ways (languagesFor in lib/lang.js); the header's EN/ES switch links the two.
const title = page.metaTitle;
const description = page.metaDescription;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: PATH, languages: languagesFor(COMMERCIAL.href) },
  openGraph: { ...openGraphBase, url: PATH, title, description, locale: 'es_MX' },
  twitter: { ...twitterBase, title, description },
};

const es = (c) => {
  const t = page.types[c.href] || {};
  return { title: t.title || c.title, text: t.text || c.text, href: c.href, image: c.image || COMMERCIAL.image, caption: t.title || c.title };
};
const SERVICES = serviceTypeCards(COMMERCIAL).map(es);
const BUILDINGS = serviceCards(COMMERCIAL).map(es);
const CHIPS = BUILDINGS.slice(0, 6).map((c) => ({ label: c.title.replace(/^(Techos (para|de) )/i, '').replace(/^./, (m) => m.toUpperCase()), href: c.href }));

const schema = pageJsonLd({
  path: PATH,
  title,
  description,
  type: 'CollectionPage',
  crumbs: page.crumbs,
  faqs: page.faqs.slice(0, 3),
  service: { name: page.hero.heading, type: page.keyword, catalog: [...SERVICES, ...BUILDINGS].map((c) => ({ name: c.title, href: c.href })) },
  image: COMMERCIAL.image,
  language: LANGS.es.code,
});

// Lean, as the English commercial hub (owner, December 15 2026: "update the es version"): still hero photo, company-first line and About,
// why owners choose us, credentials, three FAQs, the request form and the closing call. The survey is never called free.
export default function SpanishCommercialRoofingPage() {
  return (
    <main id="top" className="lean" lang="es-MX">
      <JsonLd data={schema} />
      <div className="qh-scope">
        <QhHero lang="es" crumbs={page.crumbs} title={page.hero.heading} outcome={page.hero.outcome} text={page.lead} full checks={page.hero.highlights} cta="Pida una revisión del techo" visual={<HeroPhoto image={COMMERCIAL.image} alt="Un edificio comercial con un techo plano blanco nuevo, visto desde arriba" />} />
      </div>
      <TrustLogos lang="es" />
      <LeanAbout heading={page.overview.heading} paragraphs={[page.about]} image={COMMERCIAL.image} imageAlt="Un edificio comercial con un techo plano blanco nuevo, visto desde arriba" />
      <LeanIncludes heading={page.highlights.heading} items={page.highlights.points.map((p) => p.title)} />
      <LeanCredentials lang="es" offer="commercial" />
      <Faq heading={page.faqHeading} sub={null} faqs={page.faqs.slice(0, 3)} cta={false} />
      <RoofCheck lang="es" tone="white" offer="commercial" />
      <FinalCta lang="es" heading={page.final.heading} text={page.final.text} />
    </main>
  );
}
