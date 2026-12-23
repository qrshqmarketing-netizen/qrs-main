'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TILE_REPLACEMENT } from '@/data/pages/tileReplacement';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Tile Roof Replacement page's opener (owner, December 24 2026): a scale that tips between the roof up there now and the one the visitor wants. The
// button carries both to /start/ (weightFromLink in data/start.js).
const S = TILE_REPLACEMENT.scale;
const find = (id) => S.roofs.find((r) => r.id === id);
const ARM = 150;
const Pan = ({ side, roof, dy, name }) => {
  const x = 240 + side * ARM;
  const n = Math.round(roof.mid / 160);
  return (
    <g className="tn-pan" style={{ transform: `translateY(${dy}px)` }}>
      <path className="tn-cord" d={`M${x} 62L${x - 62} 168M${x} 62L${x + 62} 168`} />
      {Array.from({ length: n }, (_, i) => <rect className={`tn-load is-${roof.id}`} x={x - 48 + (i % 2) * 5} y={153 - i * 14} width="92" height="13" rx="2" key={i} />)}
      <path className="tn-dish" d={`M${x - 72} 168H${x + 72}Q${x + 50} 190 ${x} 190Q${x - 50} 190 ${x - 72} 168Z`} />
      <text x={x} y="216">{name}</text>
    </g>
  );
};

export default function RoofScale() {
  const [now, setNow] = useState('shingle');
  const [next, setNext] = useState('clay');
  const [touched, setTouched] = useState(false);
  const pick = (set) => (id) => { set(id); setTouched(true); trackEvent('roof_scale', { roof_weight: id }); };
  const [a, b] = [find(now), find(next)];
  const tip = ((b.mid - a.mid) / 700) * 11; // degrees, new side down when heavier
  const dy = ARM * Math.sin((tip * Math.PI) / 180);
  const [title, text] = S.verdicts[now][next];
  const query = new URLSearchParams({ need: 'replacement', ...(touched && { carries: now, next }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="tn-scale">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="tn-scale">{S.heading}</h2>
        <p>{S.text}</p>
        <div className="cm-board">
          <div>
            <svg className="tn-scale" viewBox="0 0 480 300" aria-hidden="true">
              <path className="tn-post" d="M234 62H246V270H234ZM176 270H304V284H176Z" />
              <Pan side={-1} roof={a} dy={-dy} name={S.now} />
              <Pan side={1} roof={b} dy={dy} name={S.next} />
              <g className="tn-beam" style={{ transform: `rotate(${tip}deg)` }}><path d="M84 62H396" /><circle cx="240" cy="62" r="13" /></g>
            </svg>
            <dl className="tn-lbs">
              {[[S.now, a], [S.next, b]].map(([k, r]) => <div key={k}><dt>{k}: {r.label}</dt><dd><b>{r.lbs}</b> {S.per}</dd></div>)}
            </dl>
          </div>
          <div className="cm-side">
            {[[S.nowLabel, now, pick(setNow)], [S.nextLabel, next, pick(setNext)]].map(([legend, value, set]) => (
              <fieldset className="rp-material" key={legend}>
                <legend>{legend}</legend>
                {S.roofs.map((r) => <button type="button" aria-pressed={r.id === value} onClick={() => set(r.id)} key={r.id}>{r.label}</button>)}
              </fieldset>
            ))}
            <div className="tn-says" aria-live="polite">
              <h3>{title}</h3>
              <p>{text}</p>
              <p>{S.whole[0]} <b>{b.tons}</b> {S.whole[1]}</p>
              {next === 'shingle' && <Link className="cm-link" href={S.toShingle.href}>{S.toShingle.label}</Link>}
            </div>
          </div>
        </div>
        <p className="tn-note">{S.note}</p>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{S.button}</Link>
    </section>
  );
}
