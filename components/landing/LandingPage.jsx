import ProofBar from '@/components/sections/ProofBar';
import TrustLogos from '@/components/sections/TrustLogos';
import Image from 'next/image';
import Faq from '@/components/sections/Faq';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import JsonLd from '@/components/ui/JsonLd';
import Rich from '@/components/ui/Rich';
import HandUnderline from '@/components/ui/HandUnderline';
import { GoogleLogo, PhoneIcon } from '@/components/ui/icons';
import PromoRain from '@/components/widgets/PromoRain';
import { FAQS } from '@/data/faqs';
import { CREDENTIALS_PAGE, CREDENTIALS_PUBLIC } from '@/data/pages/credentials';
import { PROJECT_PAGES } from '@/data/pages/projects';
import { projectsInRegion } from '@/data/projects';
import { GOOGLE_REVIEWS as REVIEWS } from '@/data/reviews';
import { BBB, GOOGLE_REVIEWS, PHONE, TEL } from '@/data/site';
import { PAGE_INDEX } from '@/lib/pageIndex';
import { pageJsonLd } from '@/lib/structuredData';
import LandingAvatars from './LandingAvatars';
import LandingMotion from './LandingMotion';
import LandingStepper from './LandingStepper';
import LandingTracker from './LandingTracker';
import './Landing.css';

// The paid-ad landing page template (data/pages/landing.js; owner, October 19 2026). Built to convert:
//  1. Hero (December 3 2026, conversion pass): the offer as an uppercase H1 (FREE ROOF ESTIMATE, THE $199 ROOF CHECK, a written commercial price;
//     the variant's offer for the ad that sent the visitor), the ad's message-match line and text, the social proof (review avatars, the Google
//     review count, BBB A+, one Google review word for word) and the call button at the left; the quick form (LandingStepper: name, phone, ZIP) in a white
//     card at the right (id="estimate", so every button and the phone action bar scroll to it). Phones: offer, line, proof, then the form.
//  2. Proof strip, the manufacturer badges, "What we do" (service cards without links; residential and commercial), 3. three steps, 4. Google reviews, 5. recent work (photos only, no links away), 6. FAQs (links removed), 7. a closing call
//     with a button back up to the form and the phone number.
// No menu, chat, quote tab or pop-up here (lib/landing.js). The page is noindex.
const plain = (text) => String(text).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'); // FAQ answers without links, so nothing leads off the page

// "*Free* Roof Estimate": the words between stars in gold
function Offer({ text }) {
  return String(text)
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((part, i) => (part.startsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part));
}

// "Rain outside. *Dry* inside.": the word between stars in gold with a hand-drawn underline that draws itself after load
function Dream({ text }) {
  const parts = String(text).split(/(\*[^*]+\*)/).filter(Boolean);
  const out = [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part.startsWith('*')) {
      out.push(part);
      continue;
    }
    // Punctuation right after the highlighted word stays on its line ("OPEN," never leaves the comma behind)
    const tail = /^[,.!?;:’']+/.exec(parts[i + 1] || '')?.[0] || '';
    if (tail) parts[i + 1] = parts[i + 1].slice(tail.length);
    out.push(
      <span key={i} className="lp-hl-wrap">
        <u className="lp-hl">
          {part.slice(1, -1)}
          <HandUnderline variant={1} animate />
        </u>
        {tail}
      </span>
    );
  }
  return out;
}

// Recent work as a bento gallery (December 3 2026): six project photos, never links (nothing leads away from the form). Projects that match the
// ad come first (tile, flat or shingle ads; commercial buildings on the commercial page), then the newest (PROJECT_PAGES is newest first).
const KIND = [
  [/commercial|warehouse|retail/i, 'Commercial'],
  [/multi-family|apartment|townhome/i, 'Multi-family'],
  [/tile/i, 'Tile'],
  [/flat|torch/i, 'Flat'],
  [/solar/i, 'Under solar'],
];
const kindOf = (label) => KIND.find(([re]) => re.test(label))?.[1] || 'Shingle';
const RELEVANT = { tile: /tile/i, 'tile-relay': /tile/i, flat: /flat|torch/i, shingle: /shingle/i, replacement: /replacement|full roof/i };
const COMMERCIAL_WORK = [
  { src: '/images/cta-white-flat-roof-tile-coping-drone-view.webp', alt: 'Drone view of a finished white flat roof edged with clay tile on a multi-unit building', label: 'White flat roof with tile edge', kind: 'Multi-family' },
  { src: '/images/commercial-retail-flat-roof-tear-off-drone-view.webp', alt: 'Drone view of a retail building’s flat roof during the tear-off', label: 'Retail flat roof tear-off', kind: 'Commercial' },
  { src: '/images/cta-flat-roof-install-drone-view.webp', alt: 'Drone view of a white flat roof being installed on a multi-unit building, with the crew at work', label: 'Multi-unit flat roof install', kind: 'Multi-family' },
];
// `page.work` (optional): { audience: 'home' | 'community' | 'commercial', match: RegExp, region: county slug }. Homes only on the homeowner
// pages; multi-family first on the HOA page; a county page shows that county's projects first (projectsInRegion), then the newest.
function workFor(page, variant) {
  const cfg = page.work || {};
  const audience = cfg.audience || (page.name === 'commercial' ? 'commercial' : 'home');
  const all = PROJECT_PAGES.map((p) => ({ src: p.image, alt: p.imageAlt || '', label: p.label, kind: kindOf(p.label) }));
  const projects = audience === 'home' ? all.filter((w) => w.kind !== 'Commercial' && w.kind !== 'Multi-family') : all;
  const regional = cfg.region ? new Set(projectsInRegion(cfg.region, 50).map((p) => p.image)) : null;
  const re = RELEVANT[variant.tag] || cfg.match;
  const first =
    audience === 'commercial'
      ? [...COMMERCIAL_WORK, ...projects.filter((w) => ['Commercial', 'Multi-family'].includes(w.kind))]
      : audience === 'community'
        ? [...COMMERCIAL_WORK.filter((w) => w.kind === 'Multi-family'), ...projects.filter((w) => w.kind === 'Multi-family')]
        : [];
  const list = [...first, ...(regional ? projects.filter((w) => regional.has(w.src)) : []), ...(re ? projects.filter((w) => re.test(w.label)) : []), ...(audience === 'commercial' ? [] : projects)];
  return list.filter((w, i) => list.findIndex((x) => x.src === w.src) === i).slice(0, 6);
}

function faqsFor(spec) {
  if (spec.from === 'home') return spec.questions.map((q) => FAQS.find((f) => f.q.startsWith(q))).filter(Boolean).map((f) => ({ q: f.q, a: plain(f.a) }));
  const page = PAGE_INDEX.find((p) => p.path === spec.from);
  const list = page?.faqs || [];
  // `questions`: pick by the start of each question, in that order; else the first `count`
  const picked = spec.questions ? spec.questions.map((q) => list.find((f) => f.q.startsWith(q))).filter(Boolean) : list.slice(0, spec.count || 5);
  return picked.map((f) => ({ q: f.q, a: plain(f.a) }));
}

export default function LandingPage({ page, variant }) {
  const faqs = faqsFor(page.faqs);
  const badges = CREDENTIALS_PAGE.manufacturers.items.filter((m) => m.logo);
  const work = workFor(page, variant);
  const avatars = REVIEWS.slice(0, 4);

  return (
    <main id="top" className={`lp lp-${page.name}`} data-lp-name={page.name} data-lp-variant={variant.tag}>
      <JsonLd data={pageJsonLd({ path: page.path, title: page.metaTitle, description: page.metaDescription })} />
      <LandingTracker page={page.name} variant={variant.tag} />
      <LandingMotion />

      <section className={'lp-hero' + (page.storm ? ' lp-storm' : '')} aria-labelledby="lp-title">
        <Image className="lp-hero-photo" src={page.image} alt="" fill sizes="100vw" preload fetchPriority="high" />
        {/* El Niño: the pop-up's rain over the storm photo (PromoRain: fetched after load, skipped for reduced motion, Data Saver and low-end devices) */}
        <span className="lp-grain" aria-hidden="true"></span>
        {page.storm && <PromoRain rich />}
        <div className="lp-hero-inner">
          <div className="lp-hero-copy">
            {/* The offer as a pill above the headline (owner, December 3 2026); the H1 is the visitor’s problem as a question, answered (data/pages/landing.js HEROES) */}
            <p className={'lp-eyebrow lp-offer' + (page.alert ? ' lp-alert' : '')}>
              <Offer text={variant.offer} />
            </p>
            <h1 id="lp-title">
              <Dream text={variant.dream} />
            </h1>
            {/* The hero, problem first (owner, December 4 2026): the question headline, one short paragraph, the big call button and one proof
                line under it (data/pages/landing.js HEROES). "Tap to" shows only on touch screens. */}
            <p className="lp-sub">{variant.text}</p>
            <a className="btn btn-plum lp-call-btn" href={TEL}>
              <span>
                <span className="lp-call-tap">Tap to </span>Call Now: {PHONE}
              </span>
              <i className="lp-call-ico" aria-hidden="true">
                <PhoneIcon />
              </i>
            </a>
            <p className="lp-call-note">{page.callNote || `Licensed, bonded & insured · ${page.points[page.points.length - 1]}`}</p>
            {/* Social proof: four Google reviewers (live profile photos once loaded, LandingAvatars; initials before that), the Google review count (no star rating), BBB A+ */}
            <div className="lp-social">
              <LandingAvatars fallback={avatars.map((r) => ({ name: r.name, color: r.color }))} />
              <span className="lp-social-text">
                <b>
                  <GoogleLogo aria-hidden="true" /> {GOOGLE_REVIEWS.count} Google reviews
                </b>
                <small>BBB Accredited, {BBB.rating} rating · Family-owned</small>
              </span>
            </div>
            {page.quote && (
              <figure className="lp-quote">
                <blockquote>“{page.quote.text}”</blockquote>
                <figcaption>
                  {page.quote.name}, Google review
                </figcaption>
              </figure>
            )}
          </div>
          <div className="lp-hero-form" id="estimate">
            {/* Plain data only (the variants' RegExps can't go to a client component) */}
            <LandingStepper
              page={{ name: page.name, path: page.path, stepper: page.stepper, form: page.form }}
              variant={{ tag: variant.tag, service: variant.service, form: variant.form }}
              free={/\bfree\b/i.test(variant.offer)}
            />
          </div>
        </div>
      </section>

      {/* The scrolling proof marquee and the Google, BBB and Yelp logos under the hero, as on the site's other pages (owner, November 5 2026;
          they replace the static check-point strip) */}
      <ProofBar strip />
      <TrustLogos />

      {/* The Google reviews right under the Google, BBB and Yelp logos (owner, December 3 2026) */}
      <ReviewMarquee heading={page.reviewsHeading} text={`${page.proof[0]} from the people we roof for.`} />

      {/* El Niño (owner, December 4 2026): the storm response film under the reviews (plays with sound when pressed; WebM, with an MP4 for older
          iPhones; nothing loads until it is played), then the steps to take now, the last one a call */}
      {page.video && (
        <section className="lp-video" aria-labelledby="lp-video-title">
          <div className="lp-wrap">
            <h2 id="lp-video-title">{page.video.heading}</h2>
            <p className="lp-video-sub">{page.video.text}</p>
            <div className="lp-video-frame">
              <video controls playsInline preload="none" poster={page.video.poster} title={page.video.title} width="1280" height="720">
                {page.video.sources.map((s) => (
                  <source key={s.src} src={s.src} type={s.type} />
                ))}
              </video>
            </div>
          </div>
        </section>
      )}
      {page.nowSteps && (
        <section className="lp-now" aria-labelledby="lp-now-title">
          <div className="lp-wrap">
            <h2 id="lp-now-title">{page.nowSteps.heading}</h2>
            <p className="lp-video-sub">{page.nowSteps.text}</p>
            <ol>
              {page.nowSteps.steps.map((s, i) => (
                <li key={s.title} className={s.call ? 'is-call' : undefined}>
                  <span className="lp-now-num">Step {i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {s.call && (
                    <a className="btn btn-plum" href={TEL}>
                      <PhoneIcon /> Call {PHONE}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* The manufacturer certification badges from the Credentials page (data/pages/credentials.js), under the Google, BBB and Yelp logos (the BBB
          seal is in that row, so it isn't repeated here) */}
      {CREDENTIALS_PUBLIC && badges.length > 0 && (
        <section className="lp-badges" aria-label="Manufacturer certifications">
          <div className="lp-wrap">
            <ul>
              {badges.map((m) => (
                <li key={m.id}>
                  <Image src={m.logo} alt={`${m.name}${m.program ? ` ${m.program}` : ''} logo`} width={m.width || 400} height={m.height || 200} sizes="180px" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {page.services?.length > 0 && (
        <section className="lp-services" aria-labelledby="lp-services-title">
          <div className="lp-wrap">
            <h2 id="lp-services-title">What we do</h2>
            <ul>
              {page.services.map((s) => (
                <li key={s.title}>
                  <h3>
                    <Rich text={s.title} />
                  </h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
            <a className="btn btn-gold lp-jump" href="#estimate">
              {page.form.button} <span className="arrow">→</span>
            </a>
          </div>
        </section>
      )}

      {/* Recent work right after "What we do" (owner, November 5 2026), as a bento gallery of the relevant and newest projects, no links
          (December 3 2026) */}
      <section className="lp-work" aria-labelledby="lp-work-title">
        <div className="lp-wrap">
          <h2 id="lp-work-title">Recent work</h2>
          <p className="lp-work-sub">{page.workSub || 'Roofs we finished across Los Angeles & Orange County.'}</p>
          <ul className="lp-bento">
            {work.map((w, i) => (
              <li key={w.src}>
                <Image src={w.src} alt={w.alt} fill sizes={i === 0 ? '(min-width: 901px) 50vw, 100vw' : '(min-width: 901px) 25vw, 50vw'} quality={60} />
                <p>
                  <span>{w.kind}</span>
                  {w.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lp-steps" aria-labelledby="lp-steps-title">
        <div className="lp-wrap">
          <h2 id="lp-steps-title">How it works</h2>
          <ol data-lp-in="">
            {page.steps.map((s, i) => (
              <li key={s.title}>
                <span className="lp-step-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <a className="btn btn-gold lp-jump" href="#estimate">
            {page.form.button} <span className="arrow">→</span>
          </a>
        </div>
      </section>

      {faqs.length > 0 && <Faq id="lp-faq" heading="Questions, answered" sub="" faqs={faqs} cta={false} />}

      <section className="lp-final" aria-labelledby="lp-final-title">
        <div className="lp-wrap">
          <h2 id="lp-final-title">{page.closing.heading}</h2>
          <p>{page.closing.text}</p>
          <div className="lp-final-actions">
            {page.callFirst ? (
              <>
                <a className="btn btn-plum" href={TEL}>
                  <PhoneIcon /> Call now: {PHONE}
                </a>
                <a className="btn btn-line" href="#estimate">
                  {page.form.button} <span className="arrow">→</span>
                </a>
              </>
            ) : (
              <>
                <a className="btn btn-gold" href="#estimate">
                  {page.form.button} <span className="arrow">→</span>
                </a>
                <a className="btn btn-line" href={TEL}>
                  <PhoneIcon /> Call {PHONE}
                </a>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
