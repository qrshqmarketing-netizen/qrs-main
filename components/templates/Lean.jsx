import Image from 'next/image';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { BBB, BUSINESS, PHONE, TEL } from '@/data/site';
import { titleCase } from './shared';
import './Lean.css';

// The lean service and hub pages (owner, December 15 2026: "shortened but optimized … remove fluff and micro target these pages", after a
// small roofer's service page: H1, a short intro, "About the service", "What is included", credentials, then a way to get in touch).
// Every section names the page's own service in its heading, and each says one thing. Mobile first.

const strip = (text = '') => text.replace(/\*([^*]+)\*/g, '$1').replace(/__([^_]+)__/g, '$1').trim();
// "Tile Lift & Relay · *SecondLife*" → "Tile Lift & Relay"
export const serviceName = (title = '') => strip(String(title).split(' · ')[0]);

// About the service: one or two short paragraphs beside a photo
export function LeanAbout({ heading, paragraphs = [], image, imageAlt = '' }) {
  if (!paragraphs.length) return null;
  return (
    <section className="ln-sec ln-about" aria-label={strip(heading)}>
      <div className="container ln-about-in">
        <div className="ln-copy">
          <h2>{strip(heading)}</h2>
          {paragraphs.map((p, i) => (
            <p key={i}>
              <Rich text={p} />
            </p>
          ))}
        </div>
        {image && (
          <div className="ln-about-ph">
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 901px) 40vw, 92vw" quality={60} loading="lazy" />
          </div>
        )}
      </div>
    </section>
  );
}

// What is included: a short checklist, no more than 8 lines
// The phone line under a section, as on redlillyplumbing.com's service pages ("For immediate assistance … contact us at …"); commercial pages
// ask for a roof survey (never called free)
export function CallLine({ topic, offer = 'home' }) {
  return (
    <p className="ln-call">
      For help with your {topic}, call us at <a href={TEL}>{PHONE}</a> or{' '}
      <SiteLink href="/start/" prefetch={false}>{offer === 'commercial' ? 'request a roof survey' : 'schedule your free estimate'}</SiteLink>.
    </p>
  );
}

// One topic explained, then the phone line (the reference's "Clearing Bathroom Drains" section)
export function LeanExplainer({ heading, paragraphs = [], topic, offer }) {
  if (!heading || !paragraphs.length) return null;
  const title = titleCase(strip(heading).replace(/[.:]$/, ''));
  return (
    <section className="ln-sec ln-explain" aria-label={title}>
      <div className="container ln-narrow">
        <h2>{title}</h2>
        {paragraphs.map((p, i) => (
          <p key={i}>
            <Rich text={p} />
          </p>
        ))}
        <CallLine topic={topic} offer={offer} />
      </div>
    </section>
  );
}

export function LeanIncludes({ heading, items = [], intro, topic, offer }) {
  const list = [...new Set(items.map(strip).filter(Boolean))].slice(0, 8);
  if (!list.length) return null;
  return (
    <section className="ln-sec ln-incl" aria-label={strip(heading)}>
      <div className="container">
        <h2>{strip(heading)}</h2>
        {intro && <p className="ln-intro">{intro}</p>}
        <ul className="ln-checks">
          {list.map((item) => (
            <li key={item}>
              <span className="ln-tick" aria-hidden="true">✓</span>
              <Rich text={item} />
            </li>
          ))}
        </ul>
        {topic && <CallLine topic={topic} offer={offer} />}
      </div>
    </section>
  );
}

// The services a hub covers, as plain photo cards (the reference's services index)
export function LeanCards({ id, heading, intro, cards = [], lang = 'en' }) {
  if (!cards.length) return null;
  return (
    <section className="ln-sec ln-cards" id={id} aria-label={strip(heading)}>
      <div className="container">
        <h2>{strip(heading)}</h2>
        {intro && (
          <p className="ln-lead">
            <Rich text={intro} />
          </p>
        )}
        <ul className="ln-grid">
          {cards.map((c) => (
            <li key={c.href}>
              <SiteLink className="ln-card" href={c.href} prefetch={false}>
                <span className="ln-card-ph">{c.image && <Image src={c.image} alt="" fill sizes="(min-width: 1101px) 30vw, (min-width: 621px) 46vw, 92vw" quality={60} loading="lazy" />}</span>
                <b>
                  <Rich text={c.title} />
                </b>
                {c.text && <span>{strip(c.text)}</span>}
                <span className="ln-more">
                  {lang === 'es' ? 'Ver servicio' : 'View service'} <span className="arrow" aria-hidden="true">→</span>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Credentials in one paragraph: the facts anyone can check
export function LeanCredentials({ offer, lang = 'en' }) {
  const year = String(BUSINESS.licenseSince).slice(0, 4);
  if (lang === 'es')
    return (
      <section className="ln-sec ln-cred" aria-label="Con licencia, certificados y asegurados">
        <div className="container ln-cred-in">
          <h2>Con licencia, certificados y asegurados</h2>
          <p>
            {BUSINESS.legalName} es un contratista de techos familiar, con licencia desde {year} (CSLB #{BUSINESS.license}), con fianza y seguro, y
            con calificación {BBB.rating} del BBB. Estamos certificados por Owens Corning, GAF, CertainTeed, IKO y Polyglass, así que el trabajo se hace
            según sus instrucciones.{' '}
            {offer === 'commercial'
              ? 'Cada trabajo empieza con una revisión del techo hecha por un techador y un alcance y precio por escrito.'
              : 'Las instalaciones tienen una garantía de mano de obra de 10 años (llame para más detalles), y cada trabajo empieza con un alcance y precio por escrito.'}
          </p>
          <SiteLink className="ln-link" href="/credentials/" prefetch={false}>
            Vea nuestras credenciales <span className="arrow" aria-hidden="true">→</span>
          </SiteLink>
        </div>
      </section>
    );
  return (
    <section className="ln-sec ln-cred" aria-label="Credentials you can check">
      <div className="container ln-cred-in">
        <h2>Credentials You Can Check</h2>
        <p>
          {BUSINESS.legalName} is a family-owned roofing contractor you can trust: licensed since {year} (CSLB #{BUSINESS.license}), bonded and
          insured, with an {BBB.rating} rating from the BBB. We’re certified with Owens Corning, GAF, CertainTeed, IKO and Polyglass, so the work on
          your roof is done to their instructions, the right way. {offer === 'commercial' ? 'Every job starts with a roofer-led roof survey and a written scope and price.' : 'Installs carry a 10-year workmanship warranty (call for details), and every job starts with a written scope and price.'}
        </p>
        <SiteLink className="ln-link" href="/credentials/" prefetch={false}>
          See our credentials <span className="arrow" aria-hidden="true">→</span>
        </SiteLink>
      </div>
    </section>
  );
}

// Related services: one row of links, for internal linking
export function LeanRelated({ links = [] }) {
  const list = links.filter((l, i) => l?.href && links.findIndex((x) => x?.href === l.href) === i);
  if (!list.length) return null;
  return (
    <nav className="ln-sec ln-rel" aria-label="More ways we can help">
      <div className="container">
        <h2>More Ways We Can Help</h2>
        <ul>
          {list.map((l) => (
            <li key={l.href}>
              <SiteLink href={l.href} prefetch={false}>
                <Rich text={l.label} /> <span className="arrow" aria-hidden="true">→</span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
