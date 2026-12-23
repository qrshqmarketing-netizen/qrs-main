'use client';

import { useState } from 'react';
import SiteLink from '@/components/ui/SiteLink';
import { COMMERCIAL_SECTIONS } from '@/data/pages/commercialSections';

// A replacement one roof section at a time, seen from above: the visitor steps through it and the entrances stay open throughout.
const S = COMMERCIAL_SECTIONS.phases;
// Each step's four sections: o = old roof, d = open to the deck, n = new roof; and where the staging stands (-1 = none)
const STATES = ['oooo', 'dooo', 'nndo', 'nnnd', 'nnnn'];
const STAGE = [-1, 0, 2, 3, -1];
const X = [50, 185, 320, 455];
const FILL = { o: 'url(#cmOld)', d: 'url(#cmDeck)', n: 'url(#cmNew)' };

export default function PhasePlan() {
  const [step, setStep] = useState(0);
  return (
    <section className="ha rs rs-gray cm-phases" id="phases" aria-labelledby="cm-phases">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="cm-phases">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <div className="cm-steps" role="group" aria-label={S.label}>
          {S.steps.map((s, i) => <button type="button" aria-pressed={i === step} onClick={() => setStep(i)} key={s.name}><i>{i + 1}</i>{s.name}</button>)}
        </div>
        <div className="cm-phase">
          <div>
            <svg className="cm-plan" viewBox="0 0 640 380" aria-hidden="true">
              <defs>
                <pattern id="cmOld" width="34" height="200" patternUnits="userSpaceOnUse"><rect className="cm-p-old" width="34" height="200" /><path className="cm-p-oldl" d="M0 0V200" /></pattern>
                <pattern id="cmDeck" width="60" height="13" patternUnits="userSpaceOnUse"><rect className="cm-p-deck" width="60" height="13" /><path className="cm-p-deckl" d="M0 0H60M22 0V13" /></pattern>
                <pattern id="cmNew" width="34" height="200" patternUnits="userSpaceOnUse"><rect className="cm-p-new" width="34" height="200" /><path className="cm-p-newl" d="M0 0V200" /></pattern>
              </defs>
              {STAGE[step] >= 0 && (
                <g className="cm-stage" transform={`translate(${X[STAGE[step]]} 0)`}><rect x="18" y="14" width="100" height="40" /><path d="M28 24H60V44H28ZM70 24H108M70 34H108M70 44H96" /></g>
              )}
              {[...STATES[step]].map((k, i) => <rect className="cm-sec" x={X[i]} y="70" width="135" height="190" fill={FILL[k]} key={i} />)}
              <rect className="cm-edge" x="50" y="70" width="540" height="190" />
              {[[84, 100], [226, 190], [372, 110], [500, 186]].map(([x, y]) => <g className="cm-unit" key={x}><rect x={x} y={y} width="50" height="38" /><circle cx={x + 25} cy={y + 19} r="12" /></g>)}
              {[[150, 220], [420, 220]].map(([x, y]) => <circle className="cm-drain" cx={x} cy={y} r="7" key={x} />)}
              <path className="cm-walk" d="M30 276H610V304H30Z" />
              {[117, 320, 522].map((x) => <g className="cm-door" key={x}><path d={`M${x - 22} 260V282H${x + 22}V260`} /><rect x={x - 42} y="310" width="84" height="34" /><text x={x} y="334">OPEN</text></g>)}
            </svg>
            <ul className="cm-legend" role="list">{Object.entries(S.legend).map(([k, label]) => <li className={`is-${k}`} key={k}>{label}</li>)}</ul>
          </div>
          <div aria-live="polite">
            {S.steps.map((s, i) => (
              <div className="cm-words" hidden={i !== step} key={s.name}>
                <h3>{S.roof}</h3><p>{s.roof}</p>
                <h3>{S.below}</h3><p>{s.below}</p>
              </div>
            ))}
            <SiteLink className="rs-text-link" href={S.link.href}>{S.link.label}</SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
