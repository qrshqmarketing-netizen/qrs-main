import './home.css';
import HomeShortcuts from '@/components/home/HomeShortcuts';
import Faq from '@/components/sections/Faq';
import LatestArticles from '@/components/sections/LatestArticles';
import FinalCta from '@/components/sections/FinalCta';
import PartnerLogos from '@/components/sections/PartnerLogos';
import PromoSection from '@/components/sections/PromoSection';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import ServiceArea from '@/components/sections/ServiceArea';
import ElNinoAd from '@/components/home/ElNinoAd';
import HeroFilm from '@/components/home/HeroFilm';
import { HERO_BACKGROUND } from '@/components/home/QrsHome';
import '@/components/home/QrsHome.css';
import TrustLogos from '@/components/sections/TrustLogos';
import { SEASON_PROMO as promo } from '@/data/promo';
import StudioIntro from '@/components/studio/StudioIntro';
import StudioHowWeWork from '@/components/studio/StudioHowWeWork';
import { EstimateBand, ProjectShow, QuickFacts, ServiceList, WornRoof } from '@/components/home/HomeApproach';
import JsonLd from '@/components/ui/JsonLd';
import { BUSINESS, GOOGLE_REVIEWS, HOME_DESCRIPTION, HOME_TITLE } from '@/data/site';
import { HOME_LANGUAGES } from '@/lib/lang';
import { LATEST_PROJECTS } from '@/data/projectPages';
import { ROOF_FINANCING } from '@/data/services/programs';
import { homeArticles } from '@/lib/articles';
import { getHomeFaqs } from '@/lib/contentStore';
import { openGraphBase, twitterBase } from '@/lib/seo';
import { pageJsonLd } from '@/lib/structuredData';

export const metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/', languages: HOME_LANGUAGES }, // the Spanish home page is /es/ (app/es/page.js)
  openGraph: { ...openGraphBase, url: '/', title: HOME_TITLE, description: HOME_DESCRIPTION },
  twitter: { ...twitterBase, title: HOME_TITLE, description: HOME_DESCRIPTION },
};

// The home page's "Roofing Services" section: just the two top-level categories from the nav.
// The hero photo slider: the newest projects' cover photos, newest first (LATEST_PROJECTS in data/projectPages.js)
// The home hero's facts under the button: the offer's first and last points, plus the warranty (no license number here: owner's choice)


// Home page: sections in order, top to bottom, with what a customer wants first near the top: the hero and proof strip, what we do
// (residential and commercial), what other customers say, the roofing systems, the current El Niño offer, the service area check,
// why QRS, financing partners, articles, careers (for job seekers, so low), the FAQ, then the request card and closing call to action.
// Reorder or remove a line to change the page.
// Home page, studio style (components/studio/*, scoped by the `studio` class): a full-height photo hero, a quiet intro, the services as photo cards and a
// hover list, large featured projects, three steps, then the sections shared with other pages (reviews, the El Niño offer, the service area map,
// partners, articles, careers, FAQ, request card and closing call to action). The page's H1 is the hero's small
// keyword line. Reorder or remove a line to change the page.
// The home hero's background video (owner, October 26 2026: the one before the truck reel): an edit of the owner's drone footage (five QRS jobs:
// a tear-off, roofers laying shingles, two finished roofs and an orbit over a new roof), 21 seconds, looping without a jump, upscaled to 1280x720.
// WebM first, H.264 MP4 for Safari and older browsers; its first frame (HERO_POSTER) is the first paint and the fallback (PromoCard `video` and
// `photo`, HeroVideo.jsx). The truck reel (home-hero-brand.*) and the final clip (home-hero-background-final.*) stay in public/videos.
export default async function HomePage() {
  const faqs = await getHomeFaqs(); // from the dashboard (lib/contentStore.js), else data/faqs.js
  return (
    <>
      <JsonLd data={pageJsonLd({ path: '/', title: HOME_TITLE, description: HOME_DESCRIPTION, faqs })} />
      {/* Formed look (owner, December 11 2026, after formed.framer.media; on every page since the same day): components/formed/Formed.css
          and FormedMotion.jsx, switched by FORMED_THEME (data/promo.js). */}
      <ElNinoAd /> {/* the banner above the menu bar */}
      <main id="top" className="studio fm home-page showcase no-rhythm">
        {/* The hero after bricxlabs.com (owner, December 22 2026): components/home/HeroFilm.jsx. The line under it carries the page's keyword
            ("roofing contractor") in the first 100 words. */}
        <HeroFilm
          full
          title={'Your roofing contractor in Los\u00a0Angeles & Orange County'} // no line break inside the city name
          background={HERO_BACKGROUND}
          base={[`Family-owned roofing contractor · Licensed since ${BUSINESS.licenseSince.slice(0, 4)}`, 'Roof replacement & roof repair']}
        >
          <HomeShortcuts />
        </HeroFilm>
        {/* The page in mazdausa.com's manner (owner, December 22 2026): four tiles under the hero, who we are, the service lineup
            as tall photo cards on the page's one gray band, how we work, one project at a time, worn roof, service area, online estimate,
            financing, quick facts, articles, reviews, FAQ. `no-rhythm` turns off the alternating section backgrounds (Formed.css). */}
        <TrustLogos />
        <StudioIntro />
        <ServiceList />
        <StudioHowWeWork />
        <ProjectShow projects={LATEST_PROJECTS.slice(0, 8)} />
        <WornRoof />
        <ServiceArea allAreasLink premium />
        {!promo.active && <PromoSection />}
        <EstimateBand />
        <PartnerLogos {...ROOF_FINANCING.partners} />
        <QuickFacts />
        {/* the articles given a spot 1 to 3 in the dashboard (/admin/articles/), then the newest for any spot left empty */}
        <LatestArticles posts={await homeArticles()} heading="Featured Roofing __Articles__" />
        <ReviewMarquee singleRow heading="What our customers say" text={`${GOOGLE_REVIEWS.count} reviews from the people we roof for, on Google.`} />
        <Faq cta={false} faqs={faqs} heading="Roofing contractor __questions__, answered" />
        <RoofCheck />
        <FinalCta />
      </main>
    </>
  );
}
