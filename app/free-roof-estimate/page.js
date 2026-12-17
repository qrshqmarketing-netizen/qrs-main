import StepPreview from './StepPreview';
import Link from 'next/link';
import InstantQuote from '@/components/widgets/InstantQuote';
import Faq from '@/components/sections/Faq';
import JsonLd from '@/components/ui/JsonLd';
import Rich from '@/components/ui/Rich';
import TrustLogos from '@/components/sections/TrustLogos';
import { ArrowRight, PhoneIcon } from '@/components/ui/icons';
import { HOME } from '@/data/catalog';
import { BUSINESS, GOOGLE_REVIEWS, PHONE, TEL } from '@/data/site';
import { QUOTE_PAGE as P } from '@/data/pages/freeRoofEstimate';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';
import './estimate.css';

// /free-roof-estimate/: the Instant Quote as a page of its own (owner, November 17 2026). A focus page like /start/ (lib/landing.js): limited
// header and footer, no side tab, no pop-up, no phone bar. Copy in data/pages/freeRoofEstimate.js.
export const metadata = pageMetadata({ title: P.metaTitle, description: P.metaDescription, path: P.path });

const CRUMBS = [HOME, { label: P.label, href: P.path }];

export default function FreeRoofEstimatePage() {
  return (
    <main id="top" className="fre fre-wide">
      <JsonLd data={pageJsonLd({ path: P.path, title: P.metaTitle, description: P.metaDescription, crumbs: CRUMBS, faqs: P.faqs })} />

      <section className="fre-hero" aria-labelledby="rmTitle">
        <div className="container fre-card">
          <InstantQuote inline titleTag="h1" title={P.toolTitle} kicker={P.toolKicker} lead={P.toolLead} />
        </div>
        <ul className="container fre-trust" aria-label="Why use this estimate">
          <li>Free, no obligation</li>
          <li>{GOOGLE_REVIEWS.count} Google reviews</li>
          <li>Licensed &amp; insured · CSLB #{BUSINESS.license}</li>
        </ul>
      </section>

      <TrustLogos />

      <section className="section fre-steps" aria-labelledby="fre-steps-title">
        <div className="container">
          <h2 id="fre-steps-title">{P.steps.heading}</h2>
          <p className="fre-lead">{P.steps.lead}</p>
          <ol className="fre-step-list">
            {P.steps.items.map((s, i) => (
              <li key={s.title}>
                <StepPreview index={i} />
                <span className="fre-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="fre-again">
            <a className="btn btn-gold" href="#rm" data-rm-open="">Start my free roof estimate <ArrowRight className="arrow" /></a>
          </p>
        </div>
      </section>

      <section className="section fre-factors" aria-labelledby="fre-factors-title">
        <div className="container">
          <h2 id="fre-factors-title">{P.factors.heading}</h2>
          <p className="fre-lead">{P.factors.lead}</p>
          <div className="fre-cards">
            {P.factors.items.map((f) => (
              <div className="fre-card" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section fre-materials" aria-labelledby="fre-mat-title">
        <div className="container">
          <h2 id="fre-mat-title">{P.materials.heading}</h2>
          <div className="fre-cards">
            {P.materials.items.map((m) => (
              <Link className="fre-card fre-link" href={m.href} key={m.href}>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <span className="fre-learn">Learn more <ArrowRight className="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section fre-written" aria-labelledby="fre-written-title">
        <div className="container fre-narrow">
          <h2 id="fre-written-title">{P.written.heading}</h2>
          {P.written.paragraphs.map((t) => <p key={t}><Rich text={t} /></p>)}
          <p><Rich text={P.financing} /></p>
        </div>
      </section>

      <section className="section fre-written fre-local" aria-labelledby="fre-local-title">
        <div className="container fre-narrow">
          <h2 id="fre-local-title">{P.local.heading}</h2>
          {P.local.paragraphs.map((t) => <p key={t}><Rich text={t} /></p>)}
        </div>
      </section>

      <Faq id="fre-faq" heading="Free roof estimate __questions__" sub="How satellite measurements work and what your price range includes." faqs={P.faqs} cta={false} />

      <section className="section fre-close" aria-labelledby="fre-close-title">
        <div className="container fre-narrow">
          <h2 id="fre-close-title">See what a new roof could cost</h2>
          <p>Start with your property address or call to speak with a roofer.</p>
          <div className="fre-close-actions">
            <a className="btn btn-gold" href="#rm" data-rm-open="">Get my free roof estimate <ArrowRight className="arrow" /></a>
            <a className="btn btn-plum" href={TEL}><PhoneIcon /> Call {PHONE}</a>
          </div>
        </div>
      </section>

      <section className="fre-disclaimer" aria-labelledby="fre-disc-title">
        <div className="container fre-narrow">
          <h2 id="fre-disc-title">{P.disclaimer.heading}</h2>
          {P.disclaimer.paragraphs.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>
    </main>
  );
}
