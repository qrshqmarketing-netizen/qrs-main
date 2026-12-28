'use client';

import { useState } from 'react';
import Link from 'next/link';
import RoofScene, { Pause } from '@/components/roof3d/RoofScene';
import { RESIDENTIAL_SECTIONS } from '@/data/pages/residentialSections';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Residential page's roof plan (owner, December 23 2026; a 3D model of the property since December 28: components/roof3d/planner.js): each roof is a
// real toggle button that stays over its roof; the main roof takes shingles or tiles and is laid again in them. A click on the model picks the nearest
// roof too. The button carries the choices to /start/ (roofsFromLink in data/start.js).
const P = RESIDENTIAL_SECTIONS.planner;
// Where each label sits on the still picture; the live scene moves them
const AT = { main: [44, 40], flat: [75, 43], patio: [49, 24], garage: [20, 39], adu: [79, 26] };

export default function RoofPlanner() {
  const [on, setOn] = useState([]);
  const [last, setLast] = useState('');
  const [material, setMaterial] = useState('');
  const [held, setHeld] = useState(false);
  const [moving, setMoving] = useState(false);
  const picked = P.materials.find((m) => m.id === material);
  const order = Object.keys(P.parts).filter((id) => on.includes(id));

  const toggle = (id) => {
    const adding = !on.includes(id);
    setOn(adding ? [...on, id] : on.filter((x) => x !== id));
    setLast(adding ? id : on.filter((x) => x !== id).at(-1) || '');
    if (id === 'main' && !adding) setMaterial('');
    if (adding) trackEvent('roof_planner', { roof_part: id });
  };
  const choose = (id) => {
    setMaterial(id);
    if (!on.includes('main')) setOn([...on, 'main']);
    setLast('main');
  };
  const note = last === 'main' ? (picked ? picked.text : 'Good. Now tell us what it’s covered with, if you know.') : P.parts[last]?.text;
  const query = new URLSearchParams({ need: 'inspection', property: 'home', ...(order.length && { roofs: order.join(',') }), ...(material && { roof: material }) });
  const nearest = (e) => {
    if (e.target.closest('button')) return;
    const hits = [...e.currentTarget.querySelectorAll('[data-part]')].map((b) => { const r = b.getBoundingClientRect(); return [Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY), b.dataset.part]; }).sort((x, y) => x[0] - y[0]);
    if (hits[0][0] < e.currentTarget.clientWidth * 0.13) toggle(hits[0][1]);
  };

  return (
    <section className="rs rs-planner own-band" aria-labelledby="rp-h">
      <div className="container rp-board">
        <div className="rp-text">
          <p className="st-label">{P.label}</p>
          <h2 id="rp-h">{P.heading}</h2>
          <p>{P.text}</p>
          <fieldset className="rp-material">
            <legend>{P.materialLabel}</legend>
            {P.materials.map((m) => (
              <button type="button" aria-pressed={material === m.id} onClick={() => choose(m.id)} key={m.id}>{m.label}</button>
            ))}
          </fieldset>
          <div className="rp-note" aria-live="polite">
            {last ? <p><b>{P.parts[last].label}.</b> {note}</p> : <p>{P.hint}</p>}
          </div>
        </div>
        <div className="rp-plan">
          <div onClick={nearest}>
            <RoofScene name="planner" pic={material === 'Tile' ? 'planner-tile' : 'planner-shingle'} state={{ on: order, material, last }} held={held} onLive={setMoving} className="r3-plan">
              {Object.entries(P.parts).map(([id, part]) => (
                <button type="button" className="rp-hit" data-part={id} style={{ left: `${AT[id][0]}%`, top: `${AT[id][1]}%` }} aria-pressed={on.includes(id)} onClick={() => toggle(id)} key={id}>
                  <span>{part.label}</span>
                </button>
              ))}
              {moving ? <Pause held={held} what="the model" onClick={() => setHeld(!held)} /> : null}
            </RoofScene>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{P.button}</Link>
    </section>
  );
}
