'use client';

import { useState } from 'react';
import SiteLink from '@/components/ui/SiteLink';
import { SHINGLE_REPLACEMENT } from '@/data/pages/shingleReplacement';

// Open or block the low and high vents and watch the attic (owner, December 24 2026)
const S = SHINGLE_REPLACEMENT.attic;
export default function AtticAir() {
  const [low, setLow] = useState(false);
  const [high, setHigh] = useState(true);
  const state = S.states[+low][+high];
  return (
    <section className="ha rs rs-gray" id="attic" aria-labelledby="sx-attic">
      <div className="container cm-phase">
        <svg className="sx-attic" data-cool={low && high ? '' : undefined} viewBox="0 0 480 270" aria-hidden="true">
          <path className="sy-air" d="M50 196L240 62L430 196Z" />
          <path className="sy-room" d="M66 206H414V262H66Z" /><path className="sy-wool" d="M84 196q9 -13 18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0" />
          <path className="sy-roof" d="M18 206L222 60M462 206L258 60" /><path className="sy-roof" d="M222 60L228 56M258 60L252 56" />
          {high ? <path className="sy-vent" d="M214 50Q240 28 266 50" /> : <path className="sy-block" d="M220 60Q240 40 260 60" />}
          {low ? <path className="sy-vent" d="M34 212H60M420 212H446" /> : <path className="sy-block" d="M34 210H62M418 210H446" />}
          {low && <path className="sy-in" d={high ? 'M38 238Q58 190 130 160T222 84M442 238Q422 190 350 160T258 84' : 'M38 238Q58 196 112 176M442 238Q422 196 368 176'} />}
          {high && <path className="sy-hot" d={low ? 'M234 74V14M246 74V14' : 'M240 58V30'} />}
          {!(low && high) && <path className="sy-hot" d="M196 172q-10 -10 0 -20t0 -20M240 172q-10 -10 0 -20t0 -20M284 172q-10 -10 0 -20t0 -20" />}
        </svg>
        <div>
          <p className="st-label">{S.label}</p>
          <h2 id="sx-attic">{S.heading}</h2>
          <p>{S.text}</p>
          <div className="sx-switches">
            {[[S.low, low, setLow], [S.high, high, setHigh]].map(([name, on, set]) => (
              <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)} key={name}><span>{name}</span><b>{on ? S.open : S.closed}</b><i /></button>
            ))}
          </div>
          <div className="sx-air" aria-live="polite"><h3>{state.title}</h3><p>{state.text}</p></div>
          <SiteLink className="rs-text-link" href={S.link.href}>{S.link.label}</SiteLink>
        </div>
      </div>
    </section>
  );
}
