import Faq from '@/components/sections/Faq';
import LatestArticles from '@/components/sections/LatestArticles';
import FinalCta from '@/components/sections/FinalCta';
import Process from '@/components/sections/Process';
import ProofBar from '@/components/sections/ProofBar';
import TrustLogos from '@/components/sections/TrustLogos';
import SplitFeature from '@/components/sections/SplitFeature';
import StudioProjects from '@/components/studio/StudioProjects';
import RoofDiagram from '@/components/sections/RoofDiagram';
import { diagramFor } from '@/data/roofDiagrams';
import JsonLd from '@/components/ui/JsonLd';
import { HubQhHero } from './qhHeroes';
import { SvcCardGrid, SvcIncludes, SvcIntro, SvcOffer, SvcReviews, SvcTrust } from '@/components/svc/SvcSections';
import { pageJsonLd } from '@/lib/structuredData';
import { closingCta, faqHeading, faqSub, nearYou, REVIEWS_HEADING, voiceLine } from './shared';
import { heroOutcome } from '@/data/heroOutcomes';
import { articlesFor } from '@/lib/articles';
import { projectsShownOn } from '@/data/projectPages';
import { searchHeading } from '@/lib/headings';
import { companyFirst } from '@/data/companyFirst';
import { LeanAbout, LeanCards, LeanCredentials, LeanExplainer, LeanIncludes, LeanRelated, serviceName } from './Lean';
import { SimpleReviews, SimpleTrust } from '@/components/home/SimpleHome';

// Lean hubs (owner, December 15 2026, with the lean service pages): hero, review logos, about, the hub's services as cards, what's included,
// credentials, three FAQs, the request form and the closing call. Set LEAN to false for the longer layout below.
const LEAN = true;

// A hub page (e.g. /residential-roofing/tile-roofing/ or /commercial-roofing/): intro, cards for every page in the section,
// why-choose points and the Roof Check form. Content shape: `hub` in data/services/*.js.
// cards: [{ title, text, href, scene, image? }]; extraGrid: optional { heading, intro, cards } shown before them
// (commercial services); feature: optional SplitFeature props (e.g. contractors teaser); actions: hero buttons (Hero);
// process: show the general "QRS Way" steps (the service-first hubs /roof-repair/ and /roof-replacement/).
// `extra`: a section of the hub's own, after its highlights (the shingle roofing page's shingle colors)
export default async function HubPage({ hub, crumbs, eyebrow, image, imageAlt, cards, extraGrid, feature, offer, actions, process = false, extra, visual }) {
  const schema = pageJsonLd({
    path: crumbs.at(-1).href,
    title: hub.metaTitle,
    description: hub.metaDescription,
    type: 'CollectionPage',
    crumbs,
    service: { name: crumbs.at(-1).label, type: hub.keyword, catalog: [...(extraGrid?.cards || []), ...cards].map((c) => ({ name: c.title, href: c.href })) },
    faqs: hub.faqs,
    image,
  });
  const path = crumbs.at(-1).href;
  if (LEAN) {
    const faqs = (hub.faqs || []).slice(0, 3);
    const leanSchema = pageJsonLd({ path, title: hub.metaTitle, description: hub.metaDescription, type: "CollectionPage", crumbs, service: { name: crumbs.at(-1).label, type: hub.keyword, catalog: [...(extraGrid?.cards || []), ...cards].map((c) => ({ name: c.title, href: c.href })) }, faqs, image });
    const name = serviceName(crumbs.at(-1).label);
    return (
      <main id="top" className="lean">
        <JsonLd data={leanSchema} />
        <HubQhHero hub={hub} crumbs={crumbs} offer={offer} actions={actions} visual={visual} image={image} imageAlt={imageAlt} cards={cards} />
        <TrustLogos />
        <LeanAbout heading={`Expert ${name} You Can Count On`} paragraphs={[...(companyFirst(path)?.about ? [companyFirst(path).about] : hub.overview.paragraphs.slice(0, 2)), voiceLine(offer)]} image={image} imageAlt={imageAlt} />
        {/* No "Choose your roof repair" card grid (owner, December 15 2026): the hubs' service cards are off these pages */}
        <LeanIncludes heading={`${name} Services`} intro="Give us a call for help with:" items={cards.length ? cards.map((c) => c.title) : (hub.highlights.points || []).map((p) => p.title)} topic={name.toLowerCase()} offer={offer} />
        <LeanExplainer heading={hub.highlights.points?.[0]?.title} paragraphs={hub.highlights.points?.[0]?.text ? [hub.highlights.points[0].text] : []} topic={name.toLowerCase()} offer={offer} />
        {extra}
        <SimpleReviews />
        <SimpleTrust />
        {faqs.length > 0 && <Faq heading={faqHeading(hub.keyword)} sub={null} faqs={faqs} cta={false} />}
        <FinalCta {...closingCta(hub.keyword, offer)} />
      </main>
    );
  }
  // Layout (owner, October 29 2026): the service pages' design after remote.com (components/svc/): the gradient hero with the WebGL roof
  // frame, the proof strip, the overview, the hub's services as photo cards, the roof diagram, credibility with numbers, the highlights,
  // the hub's own extra section, the written-price offer, projects, review cards, articles, FAQ, the request form and the closing call to action.
  return (
    <main id="top" className="svc">
      <JsonLd data={schema} />
      {/* The new-theme hero with the hub's own animation on the earlier layout (owner, November 10 2026; qhHeroes.jsx) */}
      <HubQhHero hub={hub} crumbs={crumbs} offer={offer} actions={actions} visual={visual} image={image} imageAlt={imageAlt} cards={cards} />
      <ProofBar strip />
      {/* Google, BBB and Yelp logos linking to our profiles (owner, November 2 2026) */}
      <TrustLogos />
      <SvcIntro heading={hub.overview.heading} paragraphs={hub.overview.paragraphs} />
      {extraGrid && <SvcCardGrid id="services" heading={extraGrid.heading} intro={extraGrid.intro} cards={extraGrid.cards} />}
      <SvcCardGrid id={extraGrid ? 'buildings' : 'services'} heading={hub.cards.heading} intro={hub.cards.intro} cards={cards} tone={extraGrid ? 'cream' : 'white'} />
      {/* The blog's roof illustration where it explains this hub (data/roofDiagrams.js) */}
      <RoofDiagram diagram={diagramFor(path)} />
      <SvcTrust path={path} />
      <SvcIncludes heading={hub.highlights.heading} points={hub.highlights.points} />
      {extra}
      {process && <Process />}
      <SvcOffer offer={offer} />
      <StudioProjects projects={projectsShownOn(path).projects} heading="Recent roofing projects" />
      <SvcReviews path={path} heading={REVIEWS_HEADING} />
      {feature && <SplitFeature {...feature} tone="wash" />}
      <LatestArticles posts={await articlesFor(path)} heading="Related Roofing Articles" />
      {/* Where we do this work, with links to the county and office pages (owner, November 10 2026) */}
      <SvcIntro {...nearYou(hub.keyword, offer)} />
      {hub.faqs?.length > 0 && (
        <div className="sv-faq-wrap">
          <Faq heading={faqHeading(hub.keyword)} sub={faqSub(hub.keyword)} faqs={hub.faqs} cta={false} />
        </div>
      )}
      <FinalCta {...closingCta(hub.keyword, offer)} />
    </main>
  );
}
