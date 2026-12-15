import FinalCta from '@/components/sections/FinalCta';
import { QhHero } from '@/components/home/QrsSections';
import { HERO_BACKGROUND } from '@/components/home/QrsHome';
import '@/components/home/QrsHome.css';
import { SimpleAbout, SimpleProjectsBand, SimpleReviews, SimpleServices, SimpleTrust } from '@/components/home/SimpleHome';
import LatestArticles from '@/components/sections/LatestArticles';
import { homeArticles } from '@/lib/articles';
import JsonLd from '@/components/ui/JsonLd';
import TrustLogos from '@/components/sections/TrustLogos';
import { BUSINESS, GOOGLE_REVIEWS, HOME_DESCRIPTION, HOME_TITLE, OFFICES } from '@/data/site';
import { HOME_LANGUAGES } from '@/lib/lang';
import { openGraphBase, twitterBase } from '@/lib/seo';
import { pageJsonLd } from '@/lib/structuredData';

export const metadata = {
  title: { absolute: HOME_TITLE }, // no brand suffix: the title is the company name (owner, December 15 2026)
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/', languages: HOME_LANGUAGES }, // the Spanish home page is /es/ (app/es/page.js)
  openGraph: { ...openGraphBase, url: '/', title: HOME_TITLE, description: HOME_DESCRIPTION },
  twitter: { ...twitterBase, title: HOME_TITLE, description: HOME_DESCRIPTION },
};

// Short home page (owner, December 15 2026: "less content and set up like" a reference roofer's home page, keeping our hero video): the video
// hero with three numbers, who we are, three reviews, three trust points, a projects photo band, the residential and commercial service cards,
// then the closing call to action with the manufacturer logos. Sections in components/home/SimpleHome.jsx. The longer studio home page this
// replaced is in git history (the commit before this one); its sections (StudioIntro, StudioServices, StudioLinks, StudioHowWeWork, the reel,
// the map, financing logos, articles, FAQ and the request form) are still in the code.
const HOME_STATS = [
  { value: GOOGLE_REVIEWS.count, label: 'Google reviews' },
  { value: 12, label: 'Roofing crews' },
  { value: OFFICES.length, label: 'Local offices' },
];

export default async function HomePage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ path: '/', title: HOME_TITLE, description: HOME_DESCRIPTION })} />
      <main id="top" className="studio fm home-page home-simple">
        <div className="qh-scope">
          <QhHero
            full
            where={`Family-owned · Licensed since ${new Date(BUSINESS.licenseSince).getUTCFullYear()}`}
            areas={false}
            title="Quality Roofing Specialists"
            text={`Top-rated roofing replacement & repair services from expert roofers. As a manufacturer-certified roofing contractor with ${GOOGLE_REVIEWS.count} Google reviews, we install quality materials with proven techniques and build every roof from the deck up to keep your home or business dry.`}
            actions={[
              { label: 'Free Estimate', href: '#roof-check', style: 'gold' },
              { label: 'View Projects', href: '/projects/', style: 'line' },
            ]}
            stats={HOME_STATS}
            visual={false}
            background={HERO_BACKGROUND}
          />
        </div>
        {/* Google, BBB and Yelp logos linking to our profiles (owner, December 15 2026: kept under the hero on the short home page) */}
        <TrustLogos />
        <SimpleAbout />
        <SimpleReviews />
        <SimpleTrust />
        <SimpleProjectsBand />
        <SimpleServices />
        {/* Blog articles: the dashboard's home spots 1-3, then the newest (owner, December 15 2026) */}
        <LatestArticles posts={await homeArticles()} heading="Featured Roofing __Articles__" />
        <FinalCta />
      </main>
    </>
  );
}
