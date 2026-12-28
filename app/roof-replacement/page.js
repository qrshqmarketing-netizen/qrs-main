import '@/components/home/QrsHome.css';
import '@/app/home.css';
import '@/components/residential/Residential.css';
import RoofBuilder from '@/components/replacement/RoofBuilder';
import { RvCompare, RvNear, RvOptions, RvOverview, RvPlace } from '@/components/replacement/ReplacementSections';
import RoofDays from '@/components/replacement/RoofDays';
import RoofPrice from '@/components/replacement/RoofPrice';
import { RsAreas } from '@/components/residential/ResidentialSections';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';
import LatestArticles from '@/components/sections/LatestArticles';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import RoofCheck from '@/components/sections/RoofCheck';
import TrustLogos from '@/components/sections/TrustLogos';
import { HubQhHero } from '@/components/templates/qhHeroes';
import { serviceHubMetadata } from '@/components/templates/sectionPages';
import { closingCta, faqHeading, faqSub, nearYou, REVIEWS_HEADING } from '@/components/templates/shared';
import JsonLd from '@/components/ui/JsonLd';
import Rich from '@/components/ui/Rich';
import { HOME } from '@/data/catalog';
import { cardFor, REPLACEMENT_HUB } from '@/data/content';
import { REPLACEMENT_SECTIONS } from '@/data/pages/replacementSections';
import { articlesFor } from '@/lib/articles';
import { pageJsonLd } from '@/lib/structuredData';

// The Roof Replacement page (owner, December 23 2026: "layout and elements and components unique to this topic"), in the home page's look: a roof builder
// (the layers pulled apart), our own jobs during and after, which roof fits, the job day by day, what moves the price and every replaced roof by county.
// components/replacement/; words in data/pages/replacementSections.js and ROOF_REPLACEMENT_HUB (data/services/serviceHubs.js).
export const metadata = serviceHubMetadata(REPLACEMENT_HUB);

const { hub, href, label, image, imageAlt } = REPLACEMENT_HUB;
const crumbs = [HOME, { label, href }];
const cards = REPLACEMENT_HUB.cards.map(cardFor).filter(Boolean);
const schema = pageJsonLd({
  path: href,
  title: hub.metaTitle,
  description: hub.metaDescription,
  type: 'CollectionPage',
  crumbs,
  service: { name: label, type: hub.keyword, catalog: cards.map((c) => ({ name: c.title, href: c.href })) },
  faqs: hub.faqs,
  image,
});

export default async function RoofReplacementPage() {
  return (
    <main id="top" className="home-page showcase no-rhythm roof-replacement">
      <JsonLd data={schema} />
      <HubQhHero hub={hub} crumbs={crumbs} offer="home" image={image} imageAlt={imageAlt} visual={false} />
      <TrustLogos />
      <RoofBuilder />
      <RvOverview overview={hub.overview} />
      <RvCompare />
      <RvOptions />
      <RoofDays />
      <RvPlace highlights={hub.highlights} />
      <RoofPrice />
      <RvNear />
      <ReviewMarquee singleRow heading={REVIEWS_HEADING} />
      <RsAreas areas={REPLACEMENT_SECTIONS.areas}>
        <div className="cm-near">{nearYou(hub.keyword, 'home').paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}</div>
      </RsAreas>
      <LatestArticles posts={await articlesFor(href)} heading="Related Roofing Articles" />
      <Faq heading={faqHeading(hub.keyword)} sub={faqSub(hub.keyword)} faqs={hub.faqs} cta={false} />
      <RoofCheck />
      <FinalCta {...closingCta(hub.keyword)} />
    </main>
  );
}
