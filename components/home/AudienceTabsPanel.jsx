'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SiteLink from '@/components/ui/SiteLink';

// The tab buttons and panels of AudienceTabs.jsx. Arrow keys, Home and End move between tabs (the WAI-ARIA tabs pattern).
function Seal({ license }) {
  return (
    <div className="aud-seal" aria-hidden="true">
      <svg viewBox="0 0 200 220" role="presentation">
        <polygon points="100,6 190,58 190,162 100,214 10,162 10,58" className="aud-seal-shape" />
        <polygon points="100,20 177,65 177,155 100,200 23,155 23,65" className="aud-seal-line" />
        <circle cx="100" cy="150" r="20" className="aud-seal-check-bg" />
        <path d="M90 150 l7 7 l14 -15" className="aud-seal-check" />
      </svg>
      <span className="aud-seal-top">Licensed<br />Bonded<br />Insured</span>
      <span className="aud-seal-mid">CSLB #{license}</span>
    </div>
  );
}

function Proof({ proof }) {
  if (proof.type === 'review') {
    return (
      <figure className="aud-quote">
        <blockquote>“{proof.quote}”</blockquote>
        <figcaption>– {proof.name}, {proof.source}</figcaption>
      </figure>
    );
  }
  return (
    <Link className="aud-project" href={proof.href} prefetch={false}>
      <span className="aud-project-img">
        <Image src={proof.image} alt={proof.imageAlt} fill sizes="(min-width: 901px) 340px, 90vw" quality={60} />
      </span>
      <span className="aud-project-kicker">{proof.kicker}</span>
      <span className="aud-project-title">{proof.title}</span>
      <span className="aud-project-more">View the project <span className="arrow">→</span></span>
    </Link>
  );
}

export default function AudienceTabsPanel({ audiences, license }) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const go = (i) => {
    const n = (i + audiences.length) % audiences.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); go(active + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(active - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(audiences.length - 1); }
  };
  return (
    <>
      <div className="aud-tabs" role="tablist" aria-label="Who we roof for" onKeyDown={onKey}>
        {audiences.map((a, i) => (
          <button
            key={a.id}
            ref={(el) => (tabs.current[i] = el)}
            type="button"
            role="tab"
            id={`aud-tab-${a.id}`}
            aria-controls={`aud-panel-${a.id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className={i === active ? 'on' : undefined}
            onClick={() => setActive(i)}
          >
            {a.label}
          </button>
        ))}
      </div>
      {audiences.map((a, i) => (
        <div
          key={a.id}
          role="tabpanel"
          id={`aud-panel-${a.id}`}
          aria-labelledby={`aud-tab-${a.id}`}
          className="aud-panel"
          hidden={i !== active}
          data-no-reveal=""
        >
          <div className="aud-main">
            <h3>{a.heading}</h3>
            <p className="aud-text">{a.text}</p>
            <ul className="aud-links">
              {a.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} prefetch={false}>
                    <span className="aud-link-title">{l.label}</span>
                    <span className="aud-link-text">{l.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {a.more?.length > 0 && (
              <div className="aud-more">
                <span>More services</span>
                <ul>
                  {a.more.map((l) => (
                    <li key={l.href}><Link href={l.href} prefetch={false}>{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <p className="aud-serve"><span>Who we serve</span>{a.serve}</p>
            <SiteLink className="btn btn-gold" href={a.cta.href}>
              {a.cta.label} <span className="arrow">→</span>
            </SiteLink>
          </div>
          <div className="aud-side">
            <Seal license={license} />
            <Proof proof={a.proof} />
          </div>
        </div>
      ))}
    </>
  );
}
