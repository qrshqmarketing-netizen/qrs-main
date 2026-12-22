import Faq from '@/components/sections/Faq';
import LatestArticles from '@/components/sections/LatestArticles';
import FinalCta from '@/components/sections/FinalCta';
import PartnerLogos from '@/components/sections/PartnerLogos';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import ServiceArea from '@/components/sections/ServiceArea';
import { HERO_BACKGROUND } from '@/components/home/QrsHome';
import '@/components/home/QrsHome.css';
import ElNinoAd from '@/components/home/ElNinoAd';
import HeroFilm from '@/components/home/HeroFilm';
import { EstimateBand, ProjectShow, QuickFacts, ServiceList, WornRoof } from '@/components/home/HomeApproach';
import HomeShortcuts from '@/components/home/HomeShortcuts';
import '../home.css';
import TrustLogos from '@/components/sections/TrustLogos';
import StudioIntro from '@/components/studio/StudioIntro';
import StudioHowWeWork from '@/components/studio/StudioHowWeWork';
import JsonLd from '@/components/ui/JsonLd';
import { ES_HOME_FAQS, ES_HOME_META } from '@/data/i18n/esHome';
import { LATEST_PROJECTS } from '@/data/projectPages';
import { ROOF_FINANCING } from '@/data/services/programs';
import { BUSINESS, GOOGLE_REVIEWS } from '@/data/site';
import { homeArticles } from '@/lib/articles';
import { ES_HOME, HOME_LANGUAGES, LANGS, t } from '@/lib/lang';
import { openGraphBase, twitterBase } from '@/lib/seo';
import { pageJsonLd } from '@/lib/structuredData';

// The home page in Spanish (Mexico) (owner, December 22 2026: matched to the new English home page): the same sections as app/page.js, in the same
// order; change one and change the other. Client sections read the language from the address and the words from data/i18n/es.js; server ones take
// `lang` (data/i18n/esHome.js). Project names, article titles and Google reviews stay as written in English. Keyword: "contratista de techos".
const lang = 'es';
const { title, description, h1 } = ES_HOME_META;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: ES_HOME, languages: HOME_LANGUAGES },
  openGraph: { ...openGraphBase, url: ES_HOME, title, description, locale: 'es_MX' },
  twitter: { ...twitterBase, title, description },
};

export default async function SpanishHomePage() {
  const partners = ROOF_FINANCING.partners;
  return (
    <>
      <JsonLd data={pageJsonLd({ path: ES_HOME, title, description, faqs: ES_HOME_FAQS, language: LANGS.es.code })} />
      <ElNinoAd lang={lang} /> {/* the banner above the menu bar */}
      <main id="top" className="studio fm home-page showcase no-rhythm" lang={LANGS.es.code}>
        <HeroFilm
          full
          lang={lang}
          title={h1.replace('Los Ángeles', 'Los\u00a0Ángeles')} // no line break inside the city name
          background={HERO_BACKGROUND}
          base={[`Contratista de techos familiar · Con licencia desde ${BUSINESS.licenseSince.slice(0, 4)}`, 'Reemplazo y reparación de techos']}
        >
          <HomeShortcuts lang={lang} />
        </HeroFilm>
        <TrustLogos lang={lang} />
        <StudioIntro lang={lang} />
        <ServiceList lang={lang} />
        <StudioHowWeWork />
        <ProjectShow lang={lang} projects={LATEST_PROJECTS.slice(0, 8)} />
        <WornRoof lang={lang} />
        <ServiceArea allAreasLink premium />
        <EstimateBand lang={lang} />
        <PartnerLogos {...partners} heading={t(lang, partners.heading)} intro={t(lang, partners.intro)} />
        <QuickFacts lang={lang} />
        <LatestArticles lang={lang} posts={await homeArticles()} heading="Featured Roofing __Articles__" />
        <ReviewMarquee singleRow heading="Lo que dicen nuestros clientes" text={t(lang, '{count} reviews from the people we roof for, on Google.', { count: GOOGLE_REVIEWS.count })} />
        <Faq cta={false} faqs={ES_HOME_FAQS} heading="__Preguntas__ sobre techos, con respuesta" />
        <RoofCheck lang={lang} />
        <FinalCta lang={lang} />
      </main>
    </>
  );
}
