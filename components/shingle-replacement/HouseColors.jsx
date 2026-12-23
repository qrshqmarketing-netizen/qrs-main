'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SHINGLE_REPLACEMENT } from '@/data/pages/shingleReplacement';
import { ROOF_COLORS } from '@/data/roofColors';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Shingle Roof Replacement page's opener (owner, December 24 2026): a drawn house that takes on the visitor's wall color and each suggested roof color.
// The button carries both to /start/ (houseColorFromLink in data/start.js).
const S = SHINGLE_REPLACEMENT.colors;
const color = (id) => ROOF_COLORS.find((c) => c.id === id);
const PAINT = { white: ['#f4f4f1', '#8b949c'], cream: ['#ead9b8', '#fff'], brick: ['#a55b44', '#f1ece4'], blue: ['#8fa6b6', '#fff'], wood: ['#93694a', '#3c2a1c'], modern: ['#e4e4e1', '#1f2225'] };
const ROWS = [74, 90, 106, 122, 138];
const TABS = ROWS.flatMap((y, r) => Array.from({ length: 20 }, (_, i) => `M${30 + i * 22 + (r % 2) * 11 + ((i * 7) % 5)} ${y}v16`)).join('');

export default function HouseColors() {
  const [wallId, setWall] = useState('white');
  const [roofId, setRoof] = useState('mystic-gray');
  const [touched, setTouched] = useState(false);
  const wall = S.walls.find((w) => w.id === wallId);
  const roof = color(roofId);
  const [paint, trim] = PAINT[wallId];
  const query = new URLSearchParams({ need: 'replacement', ...(touched && { walls: wallId, color: roofId }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="sx-colors">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="sx-colors">{S.heading}</h2>
        <p>{S.text}</p>
        <div className="cm-board">
          <svg className="sx-home" viewBox="0 0 480 290" style={{ '--sx-wall': paint, '--sx-trim': trim, '--sx-roof': roof.hex }} aria-hidden="true">
            <clipPath id="sx-clip"><path d="M26 154L98 58H382L454 154Z" /></clipPath>
            <path className="sx-roof" d="M336 74V30H366V74Z" style={{ fill: '#9c7a68' }} />
            <path className="sx-wall" d="M52 154H428V268H52Z" />
            {wallId === 'brick' && <path className="sx-mortar" d={[166, 178, 190, 202, 214, 226, 238, 250, 262].map((y, r) => `M52 ${y}H428${Array.from({ length: 15 }, (_, i) => `M${64 + i * 26 + (r % 2) * 13} ${y - 12}v12`).join('')}`).join('')} />}
            {(wallId === 'wood' || wallId === 'blue') && <path className="sx-mortar" d="M52 170H428M52 186H428M52 202H428M52 218H428M52 234H428M52 250H428" />}
            <g clipPath="url(#sx-clip)">
              <path className="sx-roof" d="M26 154L98 58H382L454 154Z" />
              <path className="sx-tone" d={ROWS.flatMap((y, r) => Array.from({ length: 9 }, (_, i) => `M${40 + i * 50 + ((r * 17) % 40)} ${y}h20v16h-20Z`)).join('')} />
              <path className="sx-rows" d={`${ROWS.map((y) => `M20 ${y}H460`).join('')}${TABS}`} />
            </g>
            <path className="sx-trim" d="M22 154H458V162H22Z" />
            <path className="sx-pane" d="M84 186H154V232H84ZM326 186H396V232H326Z" /><path className="sx-frame" d="M84 186H154V232H84ZM119 186V232M326 186H396V232H326ZM361 186V232" />
            <path className="sx-trim" d="M214 184H266V268H214Z" /><circle cx="257" cy="228" r="3" fill={paint} />
            <path className="cm-ground" d="M0 269H480" />
          </svg>
          <div className="cm-side">
            <fieldset className="rp-material">
              <legend>{S.wallsLabel}</legend>
              {S.walls.map((w) => <button type="button" aria-pressed={w.id === wallId} onClick={() => { setWall(w.id); setRoof(w.roofs[0]); setTouched(true); trackEvent('house_colors', { house_color: w.id }); }} key={w.id}>{w.label}</button>)}
            </fieldset>
            <fieldset className="sx-picks">
              <legend>{S.roofsLabel}</legend>
              {wall.roofs.map((id) => (
                <button type="button" aria-pressed={id === roofId} onClick={() => { setRoof(id); setTouched(true); trackEvent('house_colors', { house_color: id }); }} key={id}>
                  <i style={{ background: color(id).hex }} />{color(id).name}
                </button>
              ))}
            </fieldset>
            <div className="sx-why" aria-live="polite"><p>{wall.why}</p></div>
            <Link className="cm-link" href={S.all.href}>{S.all.label}</Link>
          </div>
        </div>
        <p className="sx-note">{S.note}</p>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{S.button}</Link>
    </section>
  );
}
