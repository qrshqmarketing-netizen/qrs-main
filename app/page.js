import './home.css';
import '@/components/home/QrsHome.css';
import { HERO_FILM, HomeEstimate, HomeHero, HomeMainPages, HomeNews, HomeRequest, HomeStatement, HomeTiles } from '@/components/home/HomeBrief';
import { HomeReplacement, HomeServices } from '@/components/home/HomeAnswers';
import Faq from '@/components/sections/Faq';
import TrustLogos from '@/components/sections/TrustLogos';
import JsonLd from '@/components/ui/JsonLd';
import { HOME_PARTS } from '@/data/homeBrief';
import { HOME_DESCRIPTION, HOME_TITLE } from '@/data/site';
import { getHomeFaqs } from '@/lib/contentStore';
import { HOME_LANGUAGES } from '@/lib/lang';
import { openGraphBase, twitterBase } from '@/lib/seo';
import { pageJsonLd } from '@/lib/structuredData';

export const metadata = {
  title: { absolute: HOME_TITLE }, // 55 characters: no room for the company name after it
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/', languages: HOME_LANGUAGES }, // the Spanish home page is /es/ (app/es/page.js)
  openGraph: { ...openGraphBase, url: '/', title: HOME_TITLE, description: HOME_DESCRIPTION },
  twitter: { ...twitterBase, title: HOME_TITLE, description: HOME_DESCRIPTION },
};

// The home page (owner, December 28 2026: "minimal homepage to important pages", after sherritt.com and angeluspavingstones.com): the film, our review
// profiles, one statement, the four main pages, eight photo tiles, the latest jobs and articles, the online estimate and a short request form
// (components/home/HomeBrief.jsx, pages and photos in data/homeBrief.js). The next day the answers came back (owner: "Yes, restore it"): roof replacement,
// every service (components/home/HomeAnswers.jsx) and the FAQ from the dashboard, with the longer text folded. This is the page that ranks for the
// Los Angeles searches, so don't cut its words again. /es/ (app/es/page.js) is the same page in Spanish.
export default async function HomePage() {
  // The home page has no map section: that link goes to the Service Areas page
  const faqs = (await getHomeFaqs()).map((f) => ({ ...f, a: f.a.replaceAll('(#service-area)', '(/service-areas/)') }));
  return (
    <>
      <JsonLd data={pageJsonLd({ path: '/', title: HOME_TITLE, description: HOME_DESCRIPTION, image: HERO_FILM.poster, parts: HOME_PARTS, faqs })} />
      <main id="top" className="studio fm home-page showcase no-rhythm">
        <HomeHero title={['Your roofing contractor in', 'Los\u00a0Angeles & Orange\u00a0County']} />
        <TrustLogos />
        <HomeStatement />
        <HomeMainPages />
        <HomeReplacement />
        <HomeTiles />
        <HomeServices />
        <HomeNews />
        <HomeEstimate />
        <Faq heading="Roofing contractor questions, answered" faqs={faqs} cta={false} />
        <HomeRequest />
      </main>
    </>
  );
}
