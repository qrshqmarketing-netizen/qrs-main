'use client';

import { useState } from 'react';
import { SHINGLE_REPAIR } from '@/data/pages/shingleRepair';

// One shingle replaced, step by step, seen from the side (owner, December 24 2026). The CSS moves the pieces by data-step.
const S = SHINGLE_REPAIR.swap;
const slat = (x) => `M${x} 146L${x + 176} 160V167L${x} 156Z`;

export default function ShingleSwap() {
  const [step, setStep] = useState(0);
  return (
    <section className="ha rs rs-gray" id="how" aria-labelledby="sf-swap">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="sf-swap">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <div className="cm-steps" role="group" aria-label={S.heading}>
          {S.steps.map((s, i) => <button type="button" aria-pressed={i === step} onClick={() => setStep(i)} key={s.name}><i>{i + 1}</i>{s.name}</button>)}
        </div>
        <div className="cm-phase">
          <svg className="sf-swap" data-step={step} viewBox="0 48 480 214" aria-hidden="true">
            <g transform="rotate(-13 240 160) translate(0 24)">
              <path className="sw-deck" d="M-20 171H500V190H-20Z" /><path className="sw-felt" d="M-20 168H500" />
              <path className="sw-slat" d={slat(20)} />
              <g className="sw-old"><path d={slat(110)} /><path className="sw-crack" d="M150 143L156 152L150 164" /></g>
              <path className="sw-new" d={slat(110)} />
              <path className="sw-nail sw-nail-old" d="M232 144V176M226 144H238" /><path className="sw-nail sw-nail-new" d="M232 150V176M226 150H238" />
              <path className="sw-seal" d="M112 142H124" />
              <path className="sw-slat" d={slat(290)} />
              <g className="sw-above"><path className="sw-slat" d={slat(200)} /><path className="sw-seal" d="M203 158H217" /></g>
            </g>
          </svg>
          <div aria-live="polite">
            {S.steps.map((s, i) => <div className="cm-words" hidden={i !== step} key={s.name}><h3>{s.title}</h3><p>{s.text}</p></div>)}
            {step < S.steps.length - 1 && <button type="button" className="hs-btn" onClick={() => setStep(step + 1)}>Next: {S.steps[step + 1].name.toLowerCase()}</button>}
          </div>
        </div>
        <p className="sf-note">{S.note}</p>
      </div>
    </section>
  );
}
