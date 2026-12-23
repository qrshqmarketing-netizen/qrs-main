import Image from 'next/image';
import Rich from '@/components/ui/Rich';
import RoofIcon from '@/components/ui/RoofIcon';
import SiteLink from '@/components/ui/SiteLink';
import { PhoneIcon } from '@/components/ui/icons';
import { COMMERCIAL_SECTIONS as S } from '@/data/pages/commercialSections';
import { PHONE, TEL } from '@/data/site';
import './Commercial.css';

// The Commercial Roofing page's own sections (owner, December 23 2026): words in data/pages/commercialSections.js and data/services/commercial.js (hub).
const Head = ({ s, id }) => (
  <>
    <p className="st-label">{s.label}</p>
    <h2 id={id}>{s.heading}</h2>
    {s.text && <p className="rs-sub">{s.text}</p>}
  </>
);
const Survey = () => (
  <div className="ha-actions">
    <SiteLink className="hs-btn" href="#roof-check">Request a roof survey</SiteLink>
    <a className="hs-link cm-call" href={TEL}><PhoneIcon /> {PHONE}</a>
  </div>
);

export function CmOverview({ overview }) {
  const o = S.overview;
  return (
    <section className="ha rs" aria-labelledby="cm-overview">
      <div className="container rs-split">
        <figure className="rs-figure">
          <div className="rs-photo"><Image src={o.image} alt={o.alt} fill sizes="(min-width: 901px) 560px, 100vw" /></div>
          <figcaption>{o.caption} <SiteLink href={o.link.href}>{o.link.label}</SiteLink></figcaption>
        </figure>
        <div>
          <h2 id="cm-overview">{overview.heading}</h2>
          {overview.paragraphs.slice(0, 2).map((p) => <p key={p}><Rich text={p} /></p>)}
        </div>
      </div>
    </section>
  );
}

export function CmPapers() {
  const s = S.papers;
  return (
    <section className="ha rs" aria-labelledby="cm-papers">
      <div className="container">
        <Head s={s} id="cm-papers" />
        <ol className="cm-papers" role="list">
          {s.items.map((it) => (
            <li key={it.title}>
              <div className="cm-paper" aria-hidden="true">
                <b>{it.title}</b>
                {it.image ? <span className="cm-paper-photo"><Image src={it.image} alt="" fill sizes="(min-width: 901px) 320px, 90vw" /></span> : it.lines.map((l) => <span className="cm-paper-line" key={l}>{l}</span>)}
              </div>
              <p className="cm-who">{it.who}</p>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <SiteLink className="rs-text-link" href={it.href}>{it.link}</SiteLink>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CmServices() {
  const s = S.services;
  return (
    <section className="ha rs rs-gray" id="services" aria-labelledby="cm-services">
      <div className="container">
        <Head s={s} id="cm-services" />
        <ul className="cm-when" role="list">
          {s.rows.map((r) => (
            <li key={r.href}>
              <RoofIcon href={r.href} />
              <h3>{r.when}</h3>
              <p>{r.text}</p>
              <SiteLink className="rs-text-link" href={r.href}>{r.link}</SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const Tick = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5L10 18L20 6.5" /></svg>;
export function CmBids() {
  const s = S.bids;
  return (
    <section className="ha rs" aria-labelledby="cm-bids">
      <div className="container rs-choose">
        <div>
          <Head s={s} id="cm-bids" />
          <Survey />
          <SiteLink className="rs-text-link" href={s.link.href}>{s.link.label}</SiteLink>
        </div>
        <div className="cm-bid">
          <table>
            <thead><tr><th scope="col">{s.sheet}</th><th scope="col">{s.ours}</th><th scope="col">{s.other}</th></tr></thead>
            <tbody>
              {s.lines.map((l) => <tr key={l}><th scope="row">{l}</th><td><Tick /><span className="sr-only">In our scope</span></td><td><i aria-hidden="true" /><span className="sr-only">Check</span></td></tr>)}
            </tbody>
          </table>
          <p>{s.note}</p>
        </div>
      </div>
    </section>
  );
}

export function CmPartner() {
  const s = S.partner;
  return (
    <section className="ha rs rs-answers cm-partner own-band" aria-labelledby="cm-partner">
      <Image src={s.image} alt={s.alt} fill sizes="100vw" />
      <div className="container">
        <div className="cm-partner-text">
          <Head s={s} id="cm-partner" />
          <div className="ha-actions"><SiteLink className="hs-btn" href={s.link.href}>{s.link.label}</SiteLink></div>
        </div>
      </div>
    </section>
  );
}
