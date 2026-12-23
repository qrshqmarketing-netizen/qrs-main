'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FLAT_REPLACEMENT } from '@/data/pages/flatReplacement';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Flat Roof Replacement page's opener (owner, December 24 2026): the roof from above, water lines running to the way out the visitor picks, and a
// raised section (a cricket) behind whatever stands in the way. The button carries the answers to /start/ (drainFromLink in data/start.js).
const S = FLAT_REPLACEMENT.plan;
const OUT = { gutter: [240, 276], scupper: [22, 150], drain: [240, 150] };
const THINGS = { ac: { x: 340, y: 84, w: 74, h: 54 }, skylight: { x: 128, y: 92, w: 58, h: 42 } };
const STARTS = [[70, 50], [150, 44], [240, 40], [330, 44], [412, 50], [420, 120], [424, 190], [412, 246], [330, 252], [240, 254], [150, 252], [70, 246], [60, 120], [60, 190]];
const line = (out, [x, y]) => {
  const [ox, oy] = OUT[out];
  if (out === 'gutter') return y < 60 && `M${x} ${y}V262`;
  if (out === 'scupper') return x > 80 && `M${x} ${y}Q${(x + ox) / 2} ${oy + (y - oy) * 0.75} ${ox + 22} ${oy + (y - oy) * 0.12}`;
  return `M${x} ${y}L${ox + (x - ox) * 0.16} ${oy + (y - oy) * 0.16}`;
};
// The triangle on the uphill side of a thing, pointing away from the way out
const cricket = (out, { x, y, w, h }) => {
  const [dx, dy] = out === 'gutter' ? [0, -1] : [x - OUT[out][0], y - OUT[out][1]];
  if (Math.abs(dx) > Math.abs(dy)) { const s = Math.sign(dx); const e = x + (s * w) / 2; return `M${e} ${y - h / 2}L${e + s * 26} ${y}L${e} ${y + h / 2}Z`; }
  const s = Math.sign(dy); const e = y + (s * h) / 2; return `M${x - w / 2} ${e}L${x} ${e + s * 26}L${x + w / 2} ${e}Z`;
};

export default function WaterPlan() {
  const [out, setOut] = useState('gutter');
  const [has, setHas] = useState(['ac']);
  const [touched, setTouched] = useState(false);
  const did = (id) => { setTouched(true); trackEvent('water_plan', { water_answer: id }); };
  const toggle = (id) => { setHas((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id])); did(id); };
  const query = new URLSearchParams({ need: 'replacement', ...(touched && { out, ...(has.length && { on: has.join() }) }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="fn-plan">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="fn-plan">{S.heading}</h2>
        <p>{S.text}</p>
        <div className="cm-board">
          <svg className="fn-top" viewBox="0 0 480 300" aria-hidden="true">
            <path className="fn-roof" d="M24 20H456V268H24Z" />
            <path className="fn-laps" d="M24 62H456M24 104H456M24 146H456M24 188H456M24 230H456" />
            {has.includes('low') && <ellipse className="fn-low" cx="300" cy="206" rx="52" ry="24" />}
            <g className="fn-flow">{STARTS.map((s) => line(out, s)).filter(Boolean).map((d) => <path d={d} key={d} />)}</g>
            {out !== 'gutter' && <path className="fn-wall" d="M24 20H456V268H24Z" />}
            {out === 'gutter' && <><path className="fn-wall" d="M24 268V20H456V268" /><path className="fn-gutter" d="M20 274H460" /></>}
            {out === 'scupper' && <path className="fn-out" d="M12 134H36V166H12Z" />}
            {out === 'drain' && <><circle className="fn-out" cx="240" cy="150" r="13" /><path className="fn-grate" d="M233 143L247 157M247 143L233 157" /></>}
            {Object.entries(THINGS).filter(([id]) => has.includes(id)).map(([id, t]) => (
              <g key={id}>
                <path className="fn-cricket" d={cricket(out, t)} />
                <rect className={id === 'ac' ? 'fn-ac' : 'fn-sky'} x={t.x - t.w / 2} y={t.y - t.h / 2} width={t.w} height={t.h} rx="3" />
                {id === 'ac' ? <circle className="fn-fan" cx={t.x} cy={t.y} r="17" /> : <path className="fn-fan" d={`M${t.x} ${t.y - t.h / 2}V${t.y + t.h / 2}`} />}
              </g>
            ))}
          </svg>
          <div className="cm-side">
            <fieldset className="rp-material">
              <legend>{S.outLabel}</legend>
              {S.outs.map((o) => <button type="button" aria-pressed={o.id === out} onClick={() => { setOut(o.id); did(o.id); }} key={o.id}>{o.label}</button>)}
            </fieldset>
            <fieldset className="rp-material">
              <legend>{S.hasLabel}</legend>
              {S.has.map((h) => <button type="button" aria-pressed={has.includes(h.id)} onClick={() => toggle(h.id)} key={h.id}>{h.label}</button>)}
            </fieldset>
            <div className="fn-scope" aria-live="polite">
              <h3>{S.scopeTitle}</h3>
              <ul role="list">
                <li>{S.always}</li>
                <li>{S.outs.find((o) => o.id === out).scope}</li>
                {S.has.filter((h) => has.includes(h.id)).map((h) => <li key={h.id}>{h.scope}</li>)}
              </ul>
            </div>
          </div>
        </div>
        <p className="fn-note">{S.note}</p>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{S.button}</Link>
    </section>
  );
}
