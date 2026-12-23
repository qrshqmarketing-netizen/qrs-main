'use client';

import { useState } from 'react';
import SiteLink from '@/components/ui/SiteLink';
import { REPAIR_SECTIONS } from '@/data/pages/repairSections';

// Repair or replace, in three questions (the article's test): every first answer leans to a repair, every second one to a new roof, a mix is a close call.
const S = REPAIR_SECTIONS.test;
export default function RepairTest() {
  const [picks, setPicks] = useState([null, null, null]);
  const bad = picks.filter((p) => p === 1).length;
  const result = picks.includes(null) ? S.waiting : S.results[bad === 0 ? 0 : bad === picks.length ? 2 : 1];
  return (
    <section className="ha rs rs-gray" id="repair-or-replace" aria-labelledby="rt-h">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="rt-h">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <div className="rt">
          <ol role="list">
            {S.questions.map((it, i) => (
              <li key={it.q}>
                <h3 id={`rt-${i}`}>{it.q}</h3>
                <div className="rt-pick" role="group" aria-labelledby={`rt-${i}`}>
                  {it.a.map((a, n) => <button type="button" aria-pressed={picks[i] === n} onClick={() => setPicks((all) => all.map((p, x) => (x === i ? n : p)))} key={a}>{a}</button>)}
                </div>
              </li>
            ))}
          </ol>
          <div className="rt-out">
            <div aria-live="polite"><h3>{result.title}</h3><p>{result.text}</p></div>
            {result.link && <SiteLink className="hs-btn" href={result.link.href}>{result.link.label}</SiteLink>}
          </div>
        </div>
      </div>
    </section>
  );
}
