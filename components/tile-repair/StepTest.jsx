'use client';

import { useState } from 'react';
import { TILE_REPAIR } from '@/data/pages/tileRepair';

// Where a footstep cracks a tile and where it doesn't, seen from the side (owner, December 24 2026). The two spots are buttons on the drawing's row.
const S = TILE_REPAIR.step;
const tile = (x) => `M${x} 126L${x + 196} 138V150L${x} 138Z`;
const BOOT = 'M-22 0H34Q36 -14 20 -18L4 -24V-62H-22Z';

export default function StepTest() {
  const [id, setId] = useState('middle');
  return (
    <section className="ha rs rs-gray" id="stepping" aria-labelledby="tp-step">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="tp-step">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <div className="tp-step">
          <div>
            <svg className="tp-side" data-spot={id} viewBox="84 46 330 156" aria-hidden="true">
              <g transform="rotate(-9 240 150) translate(0 14)">
                <path className="tw-deck" d="M-30 170H520V190H-30Z" /><path className="tw-under" d="M-30 167H520" />
                {[-1, 0, 1, 2, 3].map((k) => <g key={k}><path className="tw-batten" d={`M${k * 140 + 158} 151H${k * 140 + 174}V166H${k * 140 + 158}Z`} /><path className="tw-tile" d={tile(k * 140 - 16)} /></g>)}
                <path className="tw-crack" d="M238 126L246 134L236 140L245 153M246 134L258 131M236 140L225 137" />
                <path className="tw-boot" d={BOOT} transform={id === 'middle' ? 'translate(232 128)' : 'translate(286 124)'} />
              </g>
            </svg>
            <div className="cm-steps" role="group" aria-label={S.text}>
              {S.spots.map((s) => <button type="button" aria-pressed={s.id === id} onClick={() => setId(s.id)} key={s.id}>{s.label}</button>)}
            </div>
          </div>
          <div>
            <div className="tp-says" aria-live="polite">
              {S.spots.map((s) => <div className="cm-words" hidden={s.id !== id} key={s.id}><h3>{s.title}</h3><p>{s.text}</p></div>)}
            </div>
            <div className="tp-who"><h3>{S.who.title}</h3><p>{S.who.text}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
