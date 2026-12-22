import Faq from '@/components/sections/Faq';
import LatestArticles from '@/components/sections/LatestArticles';
import FinalCta from '@/components/sections/FinalCta';
import PartnerLogos from '@/components/sections/PartnerLogos';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import ServiceArea from '@/components/sections/ServiceArea';
import { QhHero } from '@/components/home/QrsSections';
import { HERO_BACKGROUND } from '@/components/home/QrsHome';
import '@/components/home/QrsHome.css';
import HomeShortcuts from '@/components/home/HomeShortcuts';
import '../home.css';
import TrustLogos from '@/components/sections/TrustLogos';
import StudioIntro from '@/components/studio/StudioIntro';
import StudioHowWeWork from '@/components/studio/StudioHowWeWork';
import ProjectReel from '@/components/home/ProjectReel';
import StudioServices from '@/components/studio/StudioServices';
import JsonLd from '@/components/ui/JsonLd';
import { ES_HOME_FAQS, ES_HOME_META } from '@/data/i18n/esHome';
import { HOME_PRODUCTS } from '@/data/homeProducts';
import { LATEST_PROJECTS } from '@/data/projectPages';
import { SERVICE_CATEGORIES } from '@/data/serviceCategories';
import { ROOF_FINANCING } from '@/data/services/programs';
import { BUSINESS, GOOGLE_REVIEWS, HERO_ANNOTATIONS } from '@/data/site';
import { homeArticles } from '@/lib/articles';
import { ES_HOME, HOME_LANGUAGES, LANGS, t } from '@/lib/lang';
import { th } from '@/lib/langHome';
import { openGraphBase, twitterBase } from '@/lib/seo';
import { pageJsonLd } from '@/lib/structuredData';
import RoofIcon from '@/components/ui/RoofIcon';

// Each card gets its page's icon, drawn here on the server so the icon file stays out of the browser bundle
const withIcons = (list) => list.map((c) => ({ ...c, icon: <RoofIcon href={c.href} /> }));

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

export default async function SpanishHomePage() {
  const partners = ROOF_FINANCING.partners;
  return (
    <>
      <JsonLd data={pageJsonLd({ path: ES_HOME, title, description, faqs: ES_HOME_FAQS, language: LANGS.es.code })} />
      <main id="top" className="studio fm home-page showcase" lang={LANGS.es.code}>
        {/* The new-theme video hero, as on the English home page (owner, November 10 2026), in Spanish (QhHero lang="es") */}
        <div className="qh-scope">
          <QhHero
            lang={lang}
            where={th(lang, 'Family-owned · Licensed since {year}', { year: new Date(BUSINESS.licenseSince).getUTCFullYear() })}
            contentBelowVideo
            afterVideo={<HomeShortcuts lang={lang} />}
            title={h1}
            outcome="Vea las fotos de su techo antes de decidir."
            text={text}
            checks={HERO_ANNOTATIONS.home.slice(0, 3).map((p) => t(lang, p))}
            visual={false}
            background={HERO_BACKGROUND}
          />
        </div>
        <TrustLogos lang={lang} />
        <StudioIntro lang={lang} />
        <StudioServices gallery heading="Explore las opciones para su techo" categories={withIcons(SERVICE_CATEGORIES)} items={withIcons(HOME_PRODUCTS)} />
        <StudioHowWeWork />
        <ReviewMarquee
          singleRow
          heading={t(lang, 'What people say after the job')}
          text={t(lang, '{count} reviews from the people we roof for, on Google.', { count: GOOGLE_REVIEWS.count })}
        />
        <ProjectReel heading="Proyectos en Los Ángeles y el condado de Orange" lang={lang} projects={LATEST_PROJECTS.slice(0, 8)} />
        <ServiceArea allAreasLink premium />
        <PartnerLogos {...partners} heading={t(lang, partners.heading)} intro={t(lang, partners.intro)} />
        <LatestArticles lang={lang} posts={await homeArticles()} heading="Featured Roofing __Articles__" />
        <Faq cta={false} faqs={ES_HOME_FAQS} heading={t(lang, 'Frequently Asked __Questions__')} sub={t(lang, 'Straight answers to the questions homeowners ask us most.')} />
        <RoofCheck lang={lang} />
        <FinalCta lang={lang} />
      </main>
    </>
  );
}
