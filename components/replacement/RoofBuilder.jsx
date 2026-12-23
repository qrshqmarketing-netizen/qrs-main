'use client';

import { useState } from 'react';
import Link from 'next/link';
import { REPLACEMENT_SECTIONS } from '@/data/pages/replacementSections';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Roof Replacement page's roof builder (owner, December 23 2026): pick a roof and see its layers pulled apart; tap a layer to read what it does. Every
// roof's layers and link stay in the HTML. The button carries the choices to /start/ (newRoofFromLink in data/start.js).
const B = REPLACEMENT_SECTIONS.builder;
const line = (d) => <path className="rb-tex" d={d} />;
const every = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
// Each layer's top face, drawn on a 10 x 10 square that the matrix below lays flat (u toward the viewer's right, v away)
const FACE = {
  deck: <>{line('M0 5H10M3.4 0V5M6.8 0V5M1.7 5V10M5.1 5V10M8.5 5V10')}</>,
  under: <>{line('M2.5 0V10M5 0V10M7.5 0V10')}</>,
  metal: <><path className="rb-metal" d="M.25 .25H9.75V9.75H.25Z" /><path className="rb-metal" d="M5.6 5.6H7.8V7.8H5.6Z" /><circle className="rb-metal" cx="2.8" cy="3.2" r=".7" /></>,
  battens: <><path className="rb-batten" d={every(6, (i) => `M${0.8 + i * 1.68} .2V9.8`)} /></>,
  shingle: <>{line(every(9, (i) => `M${i + 1} 0V10`) + every(10, (i) => every(6, (n) => `M${i} ${(n * 1.8 + (i % 2) * 0.9).toFixed(2)}H${i + 1}`)))}</>,
  tile: <>{line(every(3, (i) => `M${(i + 1) * 2.5} 0V10`))}<path className="rb-curve" d={every(10, (i) => `M0 ${0.5 + i}H10`)} /></>,
  base: <>{line('M3.3 0V10M6.6 0V10')}</>,
  cap: <>{line('M2 0V10M4 0V10M6 0V10M8 0V10')}</>,
};
const W = 26, H = 5.6; // half-width and half-height of one unit of the square

export default function RoofBuilder() {
  const [want, setWant] = useState('shingle');
  const [touched, setTouched] = useState(false);
  const [now, setNow] = useState('');
  const [open, setOpen] = useState(0);
  const roof = B.roofs.find((r) => r.id === want);
  const gap = roof.layers.length === 5 ? 66 : 82;
  const note = now && now !== 'Not sure' && (B.notes[now][want] || B.notes.same);
  const query = new URLSearchParams({ need: 'replacement', ...(touched && { want }), ...(now && { now }) });

  return (
    <section className="rs rs-planner cm-planner rb-planner own-band" aria-labelledby="rb-h">
      <div className="container">
        <p className="st-label">{B.label}</p>
        <h2 id="rb-h">{B.heading}</h2>
        <p>{B.text}</p>
        <div className="cm-pick" role="group" aria-label={B.wantLabel}>
          {B.roofs.map((r) => (
            <button type="button" aria-pressed={want === r.id} onClick={() => { setWant(r.id); setTouched(true); setOpen(0); trackEvent('roof_builder', { new_roof: r.id }); }} key={r.id}>{r.label}</button>
          ))}
        </div>
        <div className="cm-board">
          <svg className="rb-stack" viewBox="0 0 600 420" aria-hidden="true">
            <g key={want}>
              {roof.layers.map((l, i) => ({ l, i })).reverse().map(({ l, i }) => {
                const y = 74 + i * gap;
                const [x0, x1, x2] = [40, 40 + W * 10, 40 + W * 20];
                return (
                  <g className={`rb-layer is-${l.id}${open === i ? ' is-open' : ''}`} style={{ '--n': roof.layers.length - i }} onClick={() => setOpen(i)} key={l.id}>
                    <path className="rb-side" d={`M${x0} ${y}L${x1} ${y + H * 10}L${x2} ${y}V${y + 9}L${x1} ${y + H * 10 + 9}L${x0} ${y + 9}Z`} />
                    <g transform={`matrix(${W} ${H} ${W} ${-H} ${x0} ${y})`}><path className="rb-top" d="M0 0H10V10H0Z" />{FACE[l.id]}</g>
                    <path className="rb-rim" d={`M${x0} ${y}L${x1} ${y - H * 10}L${x2} ${y}L${x1} ${y + H * 10}Z`} />
                  </g>
                );
              })}
            </g>
          </svg>
          <div className="cm-side">
            {B.roofs.map((r) => (
              <div hidden={r.id !== want} key={r.id}>
                <ol className="rb-list" role="list">
                  {r.layers.map((l, i) => (
                    <li key={l.id}>
                      <h3><button type="button" aria-expanded={open === i} onClick={() => setOpen(i)}>{l.name}</button></h3>
                      <p hidden={open !== i}>{l.text}</p>
                    </li>
                  ))}
                </ol>
                <Link className="cm-link" href={r.href}>{r.link}</Link>
              </div>
            ))}
            <fieldset className="rp-material">
              <legend>{B.nowLabel}</legend>
              {B.now.map((n) => <button type="button" aria-pressed={now === n.id} onClick={() => setNow(now === n.id ? '' : n.id)} key={n.id}>{n.label}</button>)}
            </fieldset>
            <p className="rb-note" aria-live="polite">{note}</p>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{B.button}</Link>
    </section>
  );
}
