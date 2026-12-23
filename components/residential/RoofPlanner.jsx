'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RESIDENTIAL_SECTIONS } from '@/data/pages/residentialSections';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Residential page's roof plan (owner, December 23 2026): the property from above, as our drone sees it. Each roof is a real toggle button laid
// over the drawing; the main roof takes shingles or tiles. The button carries the choices to /start/ (roofsFromLink in data/start.js).
const P = RESIDENTIAL_SECTIONS.planner;
const W = 640;
const H = 452;
// Where each roof sits on the drawing: x, y, width, height
const BOX = { main: [160, 142, 272, 166], flat: [444, 160, 146, 150], patio: [186, 44, 206, 86], garage: [28, 190, 116, 126], adu: [462, 32, 142, 96] };
const at = ([x, y, w, h]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%` });

const Hip = ({ x, y, w, h, fill }) => {
  const r = h / 2;
  return (
    <>
      <rect className="rp-roof" x={x} y={y} width={w} height={h} />
      {fill && <rect x={x} y={y} width={w} height={h} fill={fill} />}
      <path className="rp-shade" d={`M${x} ${y + h}L${x + r} ${y + r}H${x + w - r}L${x + w} ${y + h}Z`} />
      <path className="rp-line" d={`M${x} ${y}L${x + r} ${y + r}L${x} ${y + h}M${x + w} ${y}L${x + w - r} ${y + r}L${x + w} ${y + h}M${x + r} ${y + r}H${x + w - r}`} />
    </>
  );
};

export default function RoofPlanner() {
  const [on, setOn] = useState([]);
  const [last, setLast] = useState('');
  const [material, setMaterial] = useState('');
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
  const surface = material === 'Tile' ? 'url(#rpTile)' : material === 'Shingle' ? 'url(#rpShingle)' : '';
  const cls = (id) => `rp-part${on.includes(id) ? ' is-on' : ''}`;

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
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            <defs>
              <pattern id="rpShingle" width="28" height="16" patternUnits="userSpaceOnUse"><path className="rp-tex" d="M0 .5H28M0 8.5H28M7 0V8M21 0V8M0 8V16M14 8V16" /></pattern>
              <pattern id="rpTile" width="12" height="18" patternUnits="userSpaceOnUse"><path className="rp-tex" d="M0 4Q6 -3 12 4M.5 4V18M0 13Q6 6 12 13" /></pattern>
            </defs>
            <rect className="rp-lot" x="12" y="14" width="616" height="376" />
            <path className="rp-street" d="M0 410H640V452H0Z" />
            <path className="rp-lane" d="M10 431H640" />
            <path className="rp-ground" d="M40 316H132V410H40ZM330 366H360V410H330Z" />
            {[[74, 92, 40], [594, 356, 30], [212, 358, 24], [420, 96, 20], [520, 352, 18]].map(([x, y, r]) => (
              <g className="rp-tree" key={x}><circle cx={x} cy={y} r={r} /><circle cx={x - r * 0.2} cy={y - r * 0.2} r={r * 0.55} /></g>
            ))}
            <g className={cls('patio')}>
              <rect className="rp-roof" x="186" y="44" width="206" height="98" />
              <path className="rp-line rp-thin" d="M186 60H392M186 76H392M186 92H392M186 108H392M186 124H392" />
            </g>
            <g className={cls('main')}>
              <rect className="rp-roof" x="290" y="300" width="112" height="66" />
              {surface && <rect x="290" y="300" width="112" height="66" fill={surface} />}
              <Hip x={160} y={142} w={272} h={166} fill={surface} />
              <path className="rp-roof" d="M290 308L346 262L402 308V366H290Z" />
              {surface && <path d="M290 308L346 262L402 308V366H290Z" fill={surface} />}
              <path className="rp-line" d="M290 308L346 262L402 308M346 262V366" />
              <rect className="rp-bit" x="206" y="164" width="22" height="18" />
              <circle className="rp-bit" cx="392" cy="196" r="5" /><circle className="rp-bit" cx="368" cy="180" r="4" />
            </g>
            <g className={cls('flat')}>
              <rect className="rp-roof" x="432" y="160" width="158" height="150" />
              <rect className="rp-line rp-inner" x="442" y="170" width="138" height="130" />
              <path className="rp-line rp-thin" d="M476 170V300M510 170V300M544 170V300" />
              <rect className="rp-bit" x="528" y="184" width="36" height="30" /><circle className="rp-line" cx="546" cy="199" r="10" />
              <circle className="rp-bit" cx="460" cy="284" r="6" />
            </g>
            <g className={cls('garage')}>
              <rect className="rp-roof" x="28" y="190" width="116" height="126" />
              <path className="rp-shade" d="M86 190H144V316H86Z" /><path className="rp-line" d="M86 190V316" />
            </g>
            <g className={cls('adu')}><Hip x={462} y={32} w={142} h={96} /></g>
          </svg>
          {Object.entries(P.parts).map(([id, part]) => (
            <button type="button" className={`rp-hit rp-${id}`} style={at(BOX[id])} aria-pressed={on.includes(id)} onClick={() => toggle(id)} key={id}>
              <span>{part.label}</span>
            </button>
          ))}
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{P.button}</Link>
    </section>
  );
}
