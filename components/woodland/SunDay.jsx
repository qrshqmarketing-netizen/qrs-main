'use client';

import { useState } from 'react';
import SiteLink from '@/components/ui/SiteLink';
import { WH } from '@/data/pages/woodlandHills';

// A summer day on a Valley roof, seen from the south: the sun moves, the slope it hits turns warm and the attic heats up.
const S = WH.sun;
const SUN = { am: [92, 178], noon: [320, 52], pm: [548, 178] };
const HEAT = { am: 0.12, noon: 0.34, pm: 0.62 };

export default function SunDay() {
  const [id, setId] = useState('pm');
  const [x, y] = SUN[id];
  const hot = (slope) => `sd-slope${id === slope || id === 'noon' ? ' is-hot' : ''}`;
  return (
    <section className="ha rs rs-gray" id="valley-heat" aria-labelledby="wh-sun">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="wh-sun">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <div className="cm-steps" role="group" aria-label={S.label}>
          {S.steps.map((s, i) => <button type="button" aria-pressed={s.id === id} onClick={() => setId(s.id)} key={s.id}><i>{i + 1}</i>{s.name}</button>)}
        </div>
        <div className="cm-phase">
          <svg className="cm-plan" viewBox="0 0 640 400" aria-hidden="true">
            <path className="sd-arc" d="M66 210C130 6 510 6 574 210" />
            <g className="sd-sun" style={{ transform: `translate(${x}px, ${y}px)` }}><circle r="24" /><path d="M0 -36V-46M0 36V46M-36 0H-46M36 0H46M25 -25L33 -33M-25 -25L-33 -33M25 25L33 33M-25 25L-33 33" /></g>
            <path className="sd-wall" d="M176 262H464V376H176Z" />
            <path className="sd-attic" style={{ '--heat': HEAT[id] }} d="M176 262L320 162L464 262Z" />
            <path className="sd-edge" d="M176 262H464" />
            <path className={hot('am')} d="M150 270L320 150V170L162 282Z" />
            <path className={hot('pm')} d="M490 270L320 150V170L478 282Z" />
            <path className="sd-glass" d="M206 296H256V340H206ZM384 296H434V340H384Z" /><path className="sd-door" d="M298 376V302H342V376" />
            <path className="sd-edge" d="M96 376H544" />
            <text x="320" y="240">{S.attic}</text><text x="112" y="300">{S.east}</text><text x="528" y="300">{S.west}</text>
          </svg>
          <div aria-live="polite">
            {S.steps.map((s) => (
              <div className="cm-words" hidden={s.id !== id} key={s.id}>
                <h3>{S.roofLabel}</h3><p>{s.roof}</p>
                <h3>{S.wearLabel}</h3><p>{s.wear}</p>
              </div>
            ))}
            <div className="sd-vent">
              <h3>{S.vent.heading}</h3>
              <p>{S.vent.text}</p>
              <SiteLink className="rs-text-link" href={S.vent.link.href}>{S.vent.link.label}</SiteLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
