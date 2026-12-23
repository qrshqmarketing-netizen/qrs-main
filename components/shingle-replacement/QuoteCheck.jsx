'use client';

import { useState } from 'react';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { SHINGLE_REPLACEMENT } from '@/data/pages/shingleReplacement';

// Tick the lines a quote spells out; the rest turn into questions to ask (owner, December 24 2026)
const S = SHINGLE_REPLACEMENT.quote;
export default function QuoteCheck() {
  const [has, setHas] = useState([]);
  const missing = S.items.filter((i) => !has.includes(i.id));
  const toggle = (id) => setHas((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  return (
    <section className="ha rs" id="quote-check" aria-labelledby="sx-quote">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="sx-quote">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <div className="sx-quote">
          <ul role="list">
            {S.items.map((i) => <li key={i.id}><label><input type="checkbox" checked={has.includes(i.id)} onChange={() => toggle(i.id)} />{i.name}</label></li>)}
          </ul>
          <div className="sx-asks" aria-live="polite">
            <p className="sx-count"><b>{has.length}</b> {S.of} {S.items.length} {S.named}</p>
            {missing.length ? <><h3>{S.askTitle}</h3><ul role="list">{missing.map((i) => <li key={i.id}>{i.ask}</li>)}</ul></> : <p>{S.done}</p>}
          </div>
        </div>
        <p className="sx-ours"><Rich text={S.ours} /></p>
        <SiteLink className="rs-text-link" href={S.link.href}>{S.link.label}</SiteLink>
      </div>
    </section>
  );
}
