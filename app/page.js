import './home.css';
import SiteLink from '@/components/ui/SiteLink';
import Faq from '@/components/sections/Faq';
import LatestArticles from '@/components/sections/LatestArticles';
import FinalCta from '@/components/sections/FinalCta';
import PartnerLogos from '@/components/sections/PartnerLogos';
import PromoSection from '@/components/sections/PromoSection';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import ServiceArea from '@/components/sections/ServiceArea';
import { QhHero } from '@/components/home/QrsSections';
import { HERO_BACKGROUND } from '@/components/home/QrsHome';
import '@/components/home/QrsHome.css';
import TrustLogos from '@/components/sections/TrustLogos';
import { SEASON_PROMO as promo } from '@/data/promo';
import StudioIntro from '@/components/studio/StudioIntro';
import StudioHowWeWork from '@/components/studio/StudioHowWeWork';
import ProjectReel from '@/components/home/ProjectReel';
import StudioServices from '@/components/studio/StudioServices';
import StudioLinks from '@/components/studio/StudioLinks';
import JsonLd from '@/components/ui/JsonLd';
import { SERVICE_CATEGORIES } from '@/data/serviceCategories';
import { HOME_PRODUCTS } from '@/data/homeProducts';
import { BUSINESS, GOOGLE_REVIEWS, HERO_ANNOTATIONS, HOME_DESCRIPTION, HOME_TITLE } from '@/data/site';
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
// The words over the truck video (owner, October 14 2026: no El Niño wording or effects in the home hero). The keyword line above the headline is
// the page's H1 (HOME_H1); the button jumps to the estimate form at the bottom of the page.
const HOME_HERO = {
  heading: 'Roofs built right, from the __deck__ up.',
  text: 'A family-owned roofing contractor: roofer-led inspections, a written scope and price before any work, and careful roofers on every tile, shingle and flat roof across Los Angeles and Orange County.', // carries the keyword ("roofing contractor") in the first 100 words
  cta: 'Free Estimate',
  points: HERO_ANNOTATIONS.home.slice(0, 3),
};

// The hero's words as they were on the new home page (November 6 2026)
const HERO_TEXT =
  'We’re a family-owned roofing contractor. A roofer inspects your home or commercial building, shows you photos and explains your options. You get a written price before work begins. Our 10-year workmanship warranty covers installations (call for details).';

// The pages the two link sections list (StudioLinks; names and lines come from each page's own card)
const COMMERCIAL_LINKS = [
  '/commercial-roofing/repair/',
  '/commercial-roofing/replacement/',
  '/commercial-roofing/maintenance/',
  '/commercial-roofing/tpo-roofing/',
  '/commercial-roofing/industrial/',
  '/commercial-roofing/warehouses/',
  '/commercial-roofing/property-managers/',
  '/commercial-roofing/office-buildings/',
  '/commercial-roofing/retail/',
];
const REPAIR_REPLACEMENT_LINKS = [
  '/residential-roofing/shingle-roofing/repair/',
  '/residential-roofing/tile-roofing/repair/',
  '/residential-roofing/flat-roofing/repair/',
  '/roof-repair/emergency/',
  '/residential-roofing/shingle-roofing/replacement/',
  '/residential-roofing/tile-roofing/replacement/',
  '/residential-roofing/flat-roofing/replacement/',
  '/residential-roofing/flat-roofing/torch-down/',
  '/residential-roofing/cool-roofing/',
];

function HomeShortcuts() {
  return (
    <nav className="home-shortcuts" aria-label="Roofing shortcuts">
      {[
        ['/free-roof-estimate/', 'Online estimate', 'M4 3h16v18H4z M8 7h8 M8 12h1 M12 12h1 M16 12h1 M8 16h1 M12 16h1 M16 16h1'],
        ['/roof-repair/', 'Roof repair', 'M2 11 12 3l10 8 M5 10v11h14V10 M10 21v-7h4v7'],
        ['/projects/', 'View projects', 'M3 4h18v16H3z M3 17l6-6 5 5 3-3 4 4 M16 8h1v1h-1z'],
        ['/service-areas/', 'Service areas', 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'],
      ].map(([href, label, path]) => (
        <SiteLink key={href} href={href}>
          <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round"><path d={path} /></svg>
          {label}
        </SiteLink>
      ))}
    </nav>
  );
}

export default async function HomePage() {
  const faqs = await getHomeFaqs(); // from the dashboard (lib/contentStore.js), else data/faqs.js
  return (
    <>
      <JsonLd data={pageJsonLd({ path: '/', title: HOME_TITLE, description: HOME_DESCRIPTION, faqs })} />
      {/* Formed look (owner, December 11 2026, after formed.framer.media; on every page since the same day): components/formed/Formed.css
          and FormedMotion.jsx, switched by FORMED_THEME (data/promo.js). */}
      <main id="top" className="studio fm home-page showcase">
        {/* The new-theme hero with the background video (owner, November 10 2026: the studio home's content and meta came back, the hero stayed).
            Its styles are scoped to main.qh or a .qh-scope wrapper (QrsHome.css), so only this hero takes the new theme. */}
        <div className="qh-scope">
          <QhHero
            where={`Family-owned · Licensed since ${new Date(BUSINESS.licenseSince).getUTCFullYear()}`}
            contentBelowVideo
            afterVideo={<HomeShortcuts />}
            title="Your roofing contractor in Los Angeles & Orange County"
            outcome="See what we see before you decide."
            text={HERO_TEXT}
            checks={HOME_HERO.points}
            visual={false}
            background={HERO_BACKGROUND}
          />
        </div>
        {/* Google, BBB and Yelp logos linking to our profiles (owner, November 2 2026) */}
        <TrustLogos />
        <StudioIntro />
        <StudioServices categories={SERVICE_CATEGORIES} items={HOME_PRODUCTS} gallery heading="Explore your roofing options" />
        {/* Commercial and industrial pages, then the repair and replacement pages, as plain links (owner, November 10 2026, from the home page
            search review: the home page named commercial roofing twice, industrial never, and linked to none of these pages) */}
        <StudioLinks
          id="commercial"
          tinted
          label="Commercial & industrial"
          heading="Roofing for commercial and industrial buildings"
          text="As commercial roofing contractors in Los Angeles and Orange County, our commercial roofers start with a roof survey led by a roofer, photos and a written scope and price your owners can approve. Then we plan the work around your tenants and operations, from [commercial roof repair](/commercial-roofing/repair/) to [industrial roofing](/commercial-roofing/industrial/)."
          more={{ href: '/commercial-roofing/', label: 'All commercial roofing' }}
          links={COMMERCIAL_LINKS}
        />
        <StudioLinks
          id="repair-replacement"
          label="Repair & replacement"
          heading="Repair and replacement by roof type"
          text="Looking for roofers in LA or Orange County for a roof repair or a roof replacement? As a family-owned roofing company, our licensed roofers look at the roof first and tell you whether it needs a repair or a replacement. See [roof repair](/roof-repair/) and [roof replacement](/roof-replacement/), get a ballpark with our [free online roof estimate](/free-roof-estimate/), or go straight to your roof type."
          links={REPAIR_REPLACEMENT_LINKS}
        />
        {/* The home page's story (owner, October 15 2026, after maben.com.au): the belief statement (StudioIntro), the services, then "How we work"
            (four principles, pinned while it scrolls; it replaces "Why QRS", the process steps and the credentials strip), the reviews and the projects.
            The shingle colors moved to the shingle roofing page; "Giving back" (on the About page) and the careers band were taken off. */}
        <StudioHowWeWork />
        <ReviewMarquee heading="What our customers say" text={`${GOOGLE_REVIEWS.count} reviews from the people we roof for, on Google.`} />
        <ProjectReel heading="Projects in Los Angeles & Orange County" projects={LATEST_PROJECTS.slice(0, 8)} />
        {!promo.active && <PromoSection />}
        <ServiceArea allAreasLink premium />
        <PartnerLogos {...ROOF_FINANCING.partners} />
        {/* the articles given a spot 1 to 3 in the dashboard (/admin/articles/), then the newest for any spot left empty */}
        <LatestArticles posts={await homeArticles()} heading="Featured Roofing __Articles__" />
        <Faq cta={false} faqs={faqs} heading="Roofing contractor __questions__, answered" />
        <RoofCheck />
        <FinalCta />
      </main>
    </>
  );
}
