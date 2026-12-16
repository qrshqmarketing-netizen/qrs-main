import InstantQuote from '@/components/widgets/InstantQuote';
import JsonLd from '@/components/ui/JsonLd';
import TrustLogos from '@/components/sections/TrustLogos';
import { BUSINESS, GOOGLE_REVIEWS } from '@/data/site';
import { HOME } from '@/data/catalog';
import { QUOTE_PAGE as P } from '@/data/pages/freeRoofEstimate';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';
import './estimate.css';

// /free-roof-estimate/: the Instant Quote as a page of its own (owner, November 17 2026). Since December 8 2026 (owner) the page is only the
// estimator card at full width (InstantQuote `inline`, its title the page's H1) and one section under it saying the numbers are for education
// and ballpark estimates only. A focus page like /start/ (lib/landing.js): limited header and footer, no side tab, no pop-up, no phone bar.
// The earlier copy (steps, price factors, materials, FAQs) stays in data/pages/freeRoofEstimate.js, unused.
// Conversion pass (owner, December 16 2026: "high up on Google but not many estimates get filled out"): a row of trust points above the
// estimator, the Google / BBB / Yelp logos under it, and the disclaimer as small print headed "About this estimate" (same words; it used
// to be a large uppercase heading right under the tool).
export const metadata = pageMetadata({ title: P.metaTitle, description: P.metaDescription, path: P.path });

const CRUMBS = [HOME, { label: P.label, href: P.path }];

export default function FreeRoofEstimatePage() {
  return (
    <main id="top" className="fre fre-wide">
      <JsonLd data={pageJsonLd({ path: P.path, title: P.metaTitle, description: P.metaDescription, crumbs: CRUMBS })} />

      <section className="fre-hero" aria-labelledby="rmTitle">
        <ul className="container fre-trust" aria-label="Why use this estimate">
          <li>Free, no obligation</li>
          <li>{GOOGLE_REVIEWS.count} Google reviews</li>
          <li>Licensed &amp; insured · CSLB #{BUSINESS.license}</li>
        </ul>
        <div className="container fre-card">
          <InstantQuote inline titleTag="h1" title={P.toolTitle} kicker={P.toolKicker} lead={P.toolLead} />
        </div>
      </section>

      <TrustLogos />

      <section className="fre-disclaimer" aria-labelledby="fre-disc-title">
        <div className="container fre-narrow">
          <h2 id="fre-disc-title">{P.disclaimer.heading}</h2>
          {P.disclaimer.paragraphs.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>
    </main>
  );
}
