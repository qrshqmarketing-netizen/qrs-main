import Image from 'next/image';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { cityPath, findCity } from '@/data/locations';
import { LA } from '@/data/pages/losAngeles';
import { OFFICES } from '@/data/site';

// The Los Angeles page's own sections (owner, December 24 2026): words in data/pages/losAngeles.js, the intro paragraphs and roof conditions in
// data/locationPages.js.
const Head = ({ s, id }) => (
  <>
    <p className="st-label">{s.label}</p>
    <h2 id={id}>{s.heading}</h2>
    {s.text && <p className="rs-sub">{s.text}</p>}
  </>
);

export function LaOverview({ heading, paragraphs, considerations }) {
  const o = LA.overview;
  return (
    <section className="ha rs" aria-labelledby="la-overview">
      <div className="container">
        <div className="rs-split">
          <div>
            <h2 id="la-overview">{heading}</h2>
            {paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
          </div>
          <figure className="rs-figure">
            <div className="rs-photo"><Image src={o.image} alt={o.alt} fill sizes="(min-width: 901px) 560px, 100vw" /></div>
            <figcaption>{o.caption} <SiteLink href={o.link.href}>{o.link.label}</SiteLink></figcaption>
          </figure>
        </div>
        <ul className="la-wear" role="list">
          {considerations.map((c) => <li key={c.title}><h3>{c.title}</h3><p>{c.text}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

export function LaJobs({ text }) {
  const s = LA.jobs;
  return (
    <section className="ha rs" id="services" aria-labelledby="la-jobs">
      <div className="container la-jobs">
        <div>
          <Head s={s} id="la-jobs" />
          <p className="rs-sub"><Rich text={text} /></p>
        </div>
        <div>
          <ul role="list">
            {s.rows.map(([see, job, href]) => <li key={href}><SiteLink href={href}><span>{see}</span><b>{job}</b></SiteLink></li>)}
          </ul>
          <p className="rs-more">{s.more} {s.links.map((l) => <SiteLink className="hs-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
        </div>
      </div>
    </section>
  );
}

export function LaOffices({ text }) {
  const s = LA.offices;
  return (
    <section className="ha rs rs-gray" id="offices" aria-labelledby="la-offices">
      <div className="container">
        <Head s={s} id="la-offices" />
        <ul className="la-offices" role="list">
          {s.list.map((o) => {
            const office = OFFICES.find((x) => x.citySlug === o.slug);
            return (
              <li key={o.slug}>
                <h3><SiteLink href={cityPath(o.slug)}>{o.title}</SiteLink></h3>
                <p>{o.covers}</p>
                <a className="la-tel" href={office.tel}>{office.phone}</a>
                <ul role="list">
                  {o.places.map((p) => <li key={p}><SiteLink href={cityPath(p)}>{findCity(p).city}</SiteLink></li>)}
                </ul>
                {o.also && <p className="la-also">{o.also}</p>}
              </li>
            );
          })}
        </ul>
        <p className="la-next"><Rich text={text} /></p>
      </div>
    </section>
  );
}

const Paper = ({ q, good }) => (
  <div className={`lq${good ? ' is-good' : ''}`}>
    <div className="lq-paper"><h3>{q.title}</h3><ul role="list">{q.lines.map((l) => <li key={l}>{l}</li>)}</ul></div>
    <p>{q.after}</p>
  </div>
);
export function LaQuotes() {
  const s = LA.quotes;
  return (
    <section className="ha rs" id="compare" aria-labelledby="la-quotes">
      <div className="container">
        <Head s={s} id="la-quotes" />
        <div className="lq-pair"><Paper q={s.thin} /><Paper q={s.full} good /></div>
        <p className="cr-links">{s.links.map((l) => <SiteLink className="rs-text-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
      </div>
    </section>
  );
}
