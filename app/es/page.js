import { HERO_FILM, HomeEstimate, HomeHero, HomeMainPages, HomeNews, HomeRequest, HomeStatement, HomeTiles } from '@/components/home/HomeBrief';
import '@/components/home/QrsHome.css';
import '../home.css';
import { HomeReplacement, HomeServices } from '@/components/home/HomeAnswers';
import Faq from '@/components/sections/Faq';
import TrustLogos from '@/components/sections/TrustLogos';
import JsonLd from '@/components/ui/JsonLd';
import { HOME_PARTS } from '@/data/homeBrief';
import { ES_HOME_FAQS, ES_HOME_META } from '@/data/i18n/esHome';
import { ES_HOME, HOME_LANGUAGES, LANGS } from '@/lib/lang';
import { openGraphBase, twitterBase } from '@/lib/seo';
import { pageJsonLd } from '@/lib/structuredData';

// The home page in Spanish (Mexico): the same sections as app/page.js, in the same order; change one and change the other. The words are in
// data/i18n/esHome.js ("Short home page"), keyed by the exact English text. Project names and article titles stay in English. Keyword: "contratista de techos".
const lang = 'es';
const { title, description } = ES_HOME_META;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: ES_HOME, languages: HOME_LANGUAGES },
  openGraph: { ...openGraphBase, url: ES_HOME, title, description, locale: 'es_MX' },
  twitter: { ...twitterBase, title, description },
};

export default function SpanishHomePage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ path: ES_HOME, title, description, image: HERO_FILM.poster, parts: HOME_PARTS, faqs: ES_HOME_FAQS, language: LANGS.es.code })} />
      <main id="top" className="studio fm home-page showcase no-rhythm" lang={LANGS.es.code}>
        <HomeHero lang={lang} title={['Su contratista de techos en', 'Los\u00a0Ángeles y el condado de Orange']} />
        <TrustLogos lang={lang} />
        <HomeStatement lang={lang} />
        <HomeMainPages lang={lang} />
        <HomeReplacement lang={lang} />
        <HomeTiles lang={lang} />
        <HomeServices lang={lang} />
        <HomeNews lang={lang} />
        <HomeEstimate lang={lang} />
        <Faq heading="Preguntas sobre techos, con respuestas claras" sub="Lo que más nos preguntan los propietarios." faqs={ES_HOME_FAQS} cta={false} />
        <HomeRequest lang={lang} />
      </main>
    </>
  );
}
