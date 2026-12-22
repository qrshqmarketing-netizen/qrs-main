import Image from 'next/image';
import HandUnderline from '@/components/ui/HandUnderline';
import { GoogleLogo, PhoneIcon } from '@/components/ui/icons';
import PromoRain from '@/components/widgets/PromoRain';
import { GOOGLE_REVIEWS as REVIEWS } from '@/data/reviews';
import { BBB, GOOGLE_REVIEWS, PHONE, TEL } from '@/data/site';
import LandingAvatars from './LandingAvatars';
import LandingStepper from './LandingStepper';
import './Landing.css';

// The ad landing pages' hero (LandingPage.jsx), also the home page's El Niño ad above the menu bar (`ad`, components/home/ElNinoAd.jsx): there
// the title is a plain paragraph (the page has its own H1), the photo isn't preloaded, the rain is started by the ad when it is open, and the
// form has no id (#estimate is the form at the bottom of the home page).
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

export default function LandingHero({ page, variant, ad = false }) {
  const Title = ad ? 'p' : 'h1';
  const titleId = ad ? 'en-ad-title' : 'lp-title';
  const avatars = REVIEWS.slice(0, 4);
  return (
    <section className={'lp-hero' + (page.storm ? ' lp-storm' : '')} aria-labelledby={titleId}>
      <Image className="lp-hero-photo" src={page.image} alt="" fill sizes="100vw" {...(ad ? {} : { preload: true, fetchPriority: 'high' })} />
      {/* El Niño: the pop-up's rain over the storm photo (PromoRain: fetched after load, skipped for reduced motion, Data Saver and low-end devices) */}
      <span className="lp-grain" aria-hidden="true"></span>
      {page.storm && !ad && <PromoRain rich />}
      <div className="lp-hero-inner">
        <div className="lp-hero-copy">
          {/* The offer as a pill above the headline (owner, December 3 2026); the H1 is the visitor’s problem as a question, answered (data/pages/landing.js HEROES) */}
          <p className={'lp-eyebrow lp-offer' + (page.alert ? ' lp-alert' : '')}>
            <Offer text={variant.offer} />
          </p>
          <Title id={titleId} className="lp-title">
            <Dream text={variant.dream} />
          </Title>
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
        <div className="lp-hero-form" id={ad ? undefined : 'estimate'}>
          {/* Plain data only (the variants' RegExps can't go to a client component) */}
          <LandingStepper
            page={{ name: page.name, path: page.path, stepper: page.stepper, form: page.form }}
            variant={{ tag: variant.tag, service: variant.service, form: variant.form }}
            free={/\bfree\b/i.test(variant.offer)}
          />
        </div>
      </div>
    </section>
  );
}
