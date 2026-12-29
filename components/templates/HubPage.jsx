import Faq from '@/components/sections/Faq';

import RoofCheck from '@/components/sections/RoofCheck';

import StudioProjects from '@/components/studio/StudioProjects';
import RoofDiagram from '@/components/sections/RoofDiagram';
import { diagramFor } from '@/data/roofDiagrams';
import JsonLd from '@/components/ui/JsonLd';
import { HubQhHero } from './qhHeroes';
import { SvcCardGrid, SvcIntro, SvcReviews } from '@/components/svc/SvcSections';
import { pageJsonLd } from '@/lib/structuredData';
import { faqHeading, faqSub, REVIEWS_HEADING } from './shared';

import { projectsShownOn } from '@/data/projectPages';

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
  // Layout (owner, October 29 2026): the service pages' design after remote.com (components/svc/): the gradient hero with the WebGL roof
  // frame, the proof strip, the overview, the hub's services as photo cards, the roof diagram, credibility with numbers, the highlights,
  // the hub's own extra section, the written-price offer, projects, review cards, articles, FAQ, the request form and the closing call to action.
  return (
    <main id="top" className="svc">
      <JsonLd data={schema} />
      {/* The new-theme hero with the hub's own animation on the earlier layout (owner, November 10 2026; qhHeroes.jsx) */}
      <HubQhHero hub={hub} crumbs={crumbs} offer={offer} actions={actions} visual={visual} image={image} imageAlt={imageAlt} cards={cards} />
      <SvcIntro heading={hub.overview.heading} paragraphs={hub.overview.paragraphs} />
      {extraGrid && <SvcCardGrid id="services" heading={extraGrid.heading} intro={extraGrid.intro} cards={extraGrid.cards} />}
      <SvcCardGrid id={extraGrid ? 'buildings' : 'services'} heading={hub.cards.heading} intro={hub.cards.intro} cards={cards} tone={extraGrid ? 'cream' : 'white'} />
      {/* The blog's roof illustration where it explains this hub (data/roofDiagrams.js) */}
      <RoofDiagram diagram={diagramFor(path)} />
      {extra}
      <StudioProjects projects={projectsShownOn(path).projects} heading="Recent roofing projects" />
      <SvcReviews path={path} heading={REVIEWS_HEADING} />
      {hub.faqs?.length > 0 && (
        <div className="sv-faq-wrap">
          <Faq heading={faqHeading(hub.keyword)} sub={faqSub(hub.keyword)} faqs={hub.faqs} cta={false} />
        </div>
      )}
      <RoofCheck tone="white" offer={offer} />
    </main>
  );
}
