import InstantQuote from '@/components/widgets/InstantQuote';
import JsonLd from '@/components/ui/JsonLd';
import { HOME } from '@/data/catalog';
import { QUOTE_PAGE as P } from '@/data/pages/freeRoofEstimate';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';
import './estimate.css';

// /free-roof-estimate/: the Instant Quote as a page of its own (owner, November 17 2026). Since December 8 2026 (owner) the page is only the
// estimator card at full width (InstantQuote `inline`, its title the page's H1) and one section under it saying the numbers are for education
// and ballpark estimates only. A focus page like /start/ (lib/landing.js): limited header and footer, no side tab, no pop-up, no phone bar.
// The earlier copy (steps, price factors, materials, FAQs) stays in data/pages/freeRoofEstimate.js, unused.
export const metadata = pageMetadata({ title: P.metaTitle, description: P.metaDescription, path: P.path });

const CRUMBS = [HOME, { label: P.label, href: P.path }];

export default function FreeRoofEstimatePage() {
  return (
    <main id="top" className="fre fre-wide">
      <JsonLd data={pageJsonLd({ path: P.path, title: P.metaTitle, description: P.metaDescription, crumbs: CRUMBS })} />

      <section className="fre-hero" aria-labelledby="rmTitle">
        <div className="container fre-card">
          <InstantQuote inline titleTag="h1" title={P.toolTitle} kicker={P.toolKicker} lead={P.toolLead} />
        </div>
      </section>

      <section className="section fre-disclaimer" aria-labelledby="fre-disc-title">
        <div className="container fre-narrow">
          <h2 id="fre-disc-title">{P.disclaimer.heading}</h2>
          {P.disclaimer.paragraphs.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>
    </main>
  );
}
