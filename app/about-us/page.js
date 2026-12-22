import FinalCta from '@/components/sections/FinalCta';
import Link from 'next/link';
import '@/app/home.css';
import HeroFilm from '@/components/home/HeroFilm';
import '@/components/home/QrsHome.css';
import '@/components/home/HomeApproach.css';
import { AboutTiles, AsGiving, AsJoin, AsMission, AsNumbers, AsOffices, AsProcess, AsStory, AsValues, AsWho } from '@/components/about/AboutShow';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import TrustLogos from '@/components/sections/TrustLogos';
import JsonLd from '@/components/ui/JsonLd';
import { ABOUT_LINK, HOME } from '@/data/catalog';
import { ABOUT_PAGE as page } from '@/data/pages/about';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';
import { GOOGLE_REVIEWS } from '@/data/site';

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: ABOUT_LINK.href });

const CRUMBS = [HOME, { label: 'About Us', href: ABOUT_LINK.href }];
const HERO_IMAGE = '/images/home-hero-drone-view.webp';

const schema = pageJsonLd({ path: ABOUT_LINK.href, title: page.metaTitle, description: page.metaDescription, type: 'AboutPage', crumbs: CRUMBS, faqs: page.faqs, image: HERO_IMAGE });

// About page (content in data/pages/about.js and data/site.js) in the home page's manner (owner, December 22 2026, after mazdausa.com): the office
// building fills the hero behind the see-through menu bar, heading at the bottom left and two buttons at the right (HeroFilm); then
// four tiles, and the sections of components/about/AboutShow.jsx. `showcase no-rhythm` brings the home page's headings, buttons and tokens.
export default function AboutPage() {
  return (
    <main id="top" className="home-page showcase no-rhythm about-show">
      <JsonLd data={schema} />
      <HeroFilm
        full
        title={page.hero.heading}
        background={{ poster: '/images/woodland-hills-office.webp', alt: 'Aerial view of our office building on Ventura Blvd' }}
        base={[<><Link href="/">Home</Link> / About us</>, 'Family-owned roofing contractor']}
      >
        <AboutTiles />
      </HeroFilm>
      <TrustLogos />
      <AsWho intro={page.intro} />
      <AsNumbers />
      <AsStory story={page.story} />
      <AsMission mission={page.mission} />
      <AsValues />
      <AsProcess process={page.process} />
      <ReviewMarquee singleRow heading="What people say after the job" text={`${GOOGLE_REVIEWS.count} reviews from the people we roof for, on Google.`} />
      <AsOffices />
      <AsGiving text={page.story.paragraphs[1]} />
      <AsJoin careers={page.careers} partners={page.partners} />
      <Faq cta={false} faqs={page.faqs} heading="About QRS: FAQs" />
      <RoofCheck />
      <FinalCta
        heading="Work With a Roofer-Led Team"
        text="QRS is family-owned and local. Tell us about your roof and a roofer, not a salesperson, gives you a clear next step with a written scope and price."
      />
    </main>
  );
}
