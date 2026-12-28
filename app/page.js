import './home.css';
import '@/components/home/QrsHome.css';
import { HERO_FILM, HomeEstimate, HomeHero, HomeMainPages, HomeNews, HomeRequest, HomeStatement, HomeTiles } from '@/components/home/HomeBrief';
import TrustLogos from '@/components/sections/TrustLogos';
import JsonLd from '@/components/ui/JsonLd';
import { HOME_PARTS } from '@/data/homeBrief';
import { HOME_DESCRIPTION, HOME_TITLE } from '@/data/site';
import { HOME_LANGUAGES } from '@/lib/lang';
import { openGraphBase, twitterBase } from '@/lib/seo';
import { pageJsonLd } from '@/lib/structuredData';

export const metadata = {
  title: { absolute: HOME_TITLE }, // it opens with the company name, so no suffix
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/', languages: HOME_LANGUAGES }, // the Spanish home page is /es/ (app/es/page.js)
  openGraph: { ...openGraphBase, url: '/', title: HOME_TITLE, description: HOME_DESCRIPTION },
  twitter: { ...twitterBase, title: HOME_TITLE, description: HOME_DESCRIPTION },
};

// The short home page (owner, December 28 2026: "minimal homepage to important pages", after sherritt.com and angeluspavingstones.com): the film, our
// review profiles, one statement, the four main pages, eight photo tiles, the latest jobs and articles, the online estimate and a short request form.
// The sections are in components/home/HomeBrief.jsx, their pages and photos in data/homeBrief.js. What left the home page lives on its own page: the FAQ
// (/roofing-faq/), the map (/service-areas/), the facts (/credentials/), financing, projects, reviews. /es/ (app/es/page.js) is the same page in Spanish.
// The longer home page is in git history (f773d3b).
export default function HomePage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ path: '/', title: HOME_TITLE, description: HOME_DESCRIPTION, image: HERO_FILM.poster, parts: HOME_PARTS })} />
      <main id="top" className="studio fm home-page showcase no-rhythm">
        <HomeHero title={['Your roofing contractor in', 'Los\u00a0Angeles & Orange\u00a0County']} />
        <TrustLogos />
        <HomeStatement />
        <HomeMainPages />
        <HomeTiles />
        <HomeNews />
        <HomeEstimate />
        <HomeRequest />
      </main>
    </>
  );
}
