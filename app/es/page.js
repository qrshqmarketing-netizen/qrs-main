import FinalCta from '@/components/sections/FinalCta';
import RoofCheck from '@/components/sections/RoofCheck';
import TrustLogos from '@/components/sections/TrustLogos';
import { QhHero } from '@/components/home/QrsSections';
import { HERO_BACKGROUND } from '@/components/home/QrsHome';
import '@/components/home/QrsHome.css';
import { SimpleAbout, SimpleProjectsBand, SimpleReviews, SimpleServices, SimpleTrust } from '@/components/home/SimpleHome';
import LatestArticles from '@/components/sections/LatestArticles';
import { homeArticles } from '@/lib/articles';
import JsonLd from '@/components/ui/JsonLd';
import { ES_HOME_META } from '@/data/i18n/esHome';
import { BUSINESS, GOOGLE_REVIEWS, OFFICES } from '@/data/site';
import { ES_HOME, HOME_LANGUAGES, LANGS } from '@/lib/lang';
import { th } from '@/lib/langHome';
import { openGraphBase, twitterBase } from '@/lib/seo';
import { pageJsonLd } from '@/lib/structuredData';

// The home page in Spanish (Mexico) (owner, November 3 2026; matched to the studio home page on November 4 2026): the same sections as
// app/page.js, in the same order. The client sections read the language from the address (components/ui/useLang.js) and the words from
// data/i18n/es.js; the server ones take `lang` (StudioIntro reads data/i18n/esHome.js). Project names, article titles and Google reviews stay
// as written in English, and every link leads to the English pages. Back on this layout November 10 2026 (owner), with the new video hero on top. Keyword: "contratista de techos" (title, description, H1 and the hero line).
const lang = 'es';
const { title, description, h1, text } = ES_HOME_META;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: ES_HOME, languages: HOME_LANGUAGES },
  openGraph: { ...openGraphBase, url: ES_HOME, title, description, locale: 'es_MX' },
  twitter: { ...twitterBase, title, description },
};

// Stats under the hero, as on the English home page
const HOME_STATS = [
  { value: GOOGLE_REVIEWS.count, label: 'Reseñas en Google' },
  { value: 12, label: 'Cuadrillas de techadores' },
  { value: OFFICES.length, label: 'Oficinas locales' },
];

// The short home page in Spanish (owner, December 15 2026: "update the es version"): the same sections as app/page.js, plus the Spanish
// request form before the closing call (the step-by-step form at /start/ is English only)
export default async function SpanishHomePage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ path: ES_HOME, title, description, language: LANGS.es.code })} />
      <main id="top" className="studio fm home-page home-simple" lang={LANGS.es.code}>
        <div className="qh-scope">
          <QhHero
            full
            lang={lang}
            where={th(lang, 'Family-owned · Licensed since {year}', { year: new Date(BUSINESS.licenseSince).getUTCFullYear() })}
            areas={false}
            title={h1}
            text={text}
            actions={[
              { label: 'Cotización gratis', href: '#roof-check', style: 'gold' },
              { label: 'Ver proyectos', href: '/projects/', style: 'line' },
            ]}
            stats={HOME_STATS}
            visual={false}
            background={HERO_BACKGROUND}
          />
        </div>
        <TrustLogos lang={lang} />
        <SimpleAbout lang={lang} />
        <SimpleReviews lang={lang} />
        <SimpleTrust lang={lang} />
        <SimpleProjectsBand lang={lang} />
        <SimpleServices lang={lang} />
        <LatestArticles lang={lang} posts={await homeArticles()} heading="Featured Roofing __Articles__" />
        <RoofCheck lang={lang} />
        <FinalCta lang={lang} />
      </main>
    </>
  );
}
