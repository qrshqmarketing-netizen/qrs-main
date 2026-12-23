'use client';

import { useState } from 'react';
import Link from 'next/link';
import { WH } from '@/data/pages/woodlandHills';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Woodland Hills page's finder (owner, December 23 2026): the lay of the land from the gated streets in the west, over the hills, down to the
// Boulevard and the Valley floor. Pick where the home is and see what the roof deals with there. Every spot's words and link stay in the HTML. The
// button carries the answers to /start/ (valleyFromLink in data/start.js).
const S = WH.valley;
const House = ({ x, y, s = 1, flat }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="cm-fill" d="M-25 0V-22H25V0Z" />
    <path className="cm-roof" d="M-32 -21L0 -42L32 -21Z" />
    {flat && <><path className="cm-fill" d="M25 0V-17H50V0Z" /><path className="cm-roof" d="M23 -17H53V-22H23Z" /></>}
    <path className="cm-glass" d="M-17 -16H-5V-6H-17ZM6 -16H17V-6H6Z" />
  </g>
);
const RINGS = { hills: [318, 112, 74, 50], floor: [676, 304, 92, 44], shared: [566, 254, 48, 74], west: [92, 196, 88, 52] };

export default function ValleyFinder() {
  const [id, setId] = useState('hills');
  const [touched, setTouched] = useState(false);
  const [roof, setRoof] = useState('');
  const [cx, cy, rx, ry] = RINGS[id];
  const query = new URLSearchParams({ need: 'inspection', ...(touched && { valley: id }), ...(roof && { roof }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="wh-finder">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="wh-finder">{S.heading}</h2>
        <p>{S.text}</p>
        <div className="cm-pick" role="group" aria-label={S.heading}>
          {S.spots.map((s) => (
            <button type="button" aria-pressed={id === s.id} onClick={() => { setId(s.id); setTouched(true); trackEvent('valley_finder', { valley_spot: s.id }); }} key={s.id}>{s.label}</button>
          ))}
        </div>
        <div className="cm-board">
          <svg className="wv-land" viewBox="0 0 780 390" aria-hidden="true">
            <circle className="wv-sun" cx="560" cy="62" r="26" />
            <path className="wv-far" d="M0 176Q70 128 150 150T300 60Q352 44 398 96T520 214Q640 236 780 208V330H0Z" />
            <path className="wv-ground" d="M0 214Q80 202 172 216C214 210 236 128 296 122H352C392 128 410 292 452 306H780V390H0Z" />
            <path className="cm-line" d="M0 214Q80 202 172 216C214 210 236 128 296 122H352C392 128 410 292 452 306H780" />
            {/* the hill road, and brush on the open slopes */}
            <path className="wv-road" d="M446 322C392 312 420 262 380 236S330 196 316 140" />
            {[[222, 186], [236, 168], [250, 214], [272, 180], [290, 206], [262, 240], [402, 214], [212, 232]].map(([x, y]) => <path className="cm-thin" d={`M${x - 7} ${y}q7 -13 14 0`} key={`${x}${y}`} />)}
            {/* the gated street */}
            <House x={50} y={210} s={0.85} /><House x={114} y={210} s={0.85} />
            <path className="cm-line" d="M154 216V186M172 216V186M154 192L172 204M154 204L172 192" /><path className="cm-roof" d="M150 180H158V188H150ZM168 180H176V188H168Z" />
            <House x={318} y={122} />
            {/* the Boulevard and our office */}
            <path className="cm-fill" d="M464 306V250H516V306Z" /><path className="cm-roof" d="M460 244H520V252H460Z" /><path className="cm-glass" d="M472 260H508V268H472ZM472 274H508V282H472ZM472 288H484V306H472ZM492 288H508V296H492Z" />
            <path className="wv-pin" d="M490 236C478 220 474 214 474 206A16 16 0 0 1 506 206C506 214 502 220 490 236Z" /><path className="wv-mark" d="M482 208L490 201L498 208" />
            {/* the townhomes, then the Valley floor */}
            <path className="cm-fill" d="M536 306V228H596V306Z" /><path className="cm-roof" d="M531 229L551 208L566 224L581 208L601 229Z" /><path className="cm-glass" d="M544 240H558V252H544ZM574 240H588V252H574ZM544 262H558V274H544ZM574 262H588V274H574Z" /><path className="cm-line" d="M566 229V306" />
            <House x={644} y={306} flat /><House x={732} y={306} s={0.9} />
            <ellipse className="cm-ring" cx={cx} cy={cy} rx={rx} ry={ry} key={id} />
            <text className="wv-text" x="490" y="336">{S.office}</text>
            <path className="cm-thin" d="M452 350H780" /><text className="wv-text wv-small" x="616" y="372">Ventura Boulevard and the Valley floor</text>
          </svg>
          <div className="cm-side">
            <div aria-live="polite">
              {S.spots.map((s) => (
                <div className="cm-words" hidden={s.id !== id} key={s.id}>
                  <h3>{S.here}</h3><p>{s.here}</p>
                  <h3>{S.plan}</h3><p>{s.plan}</p>
                  <Link className="cm-link" href={s.href}>{s.link}</Link>
                </div>
              ))}
            </div>
            <fieldset className="rp-material">
              <legend>{S.roofLabel}</legend>
              {S.roofs.map((r) => <button type="button" aria-pressed={roof === r} onClick={() => setRoof(roof === r ? '' : r)} key={r}>{r}</button>)}
            </fieldset>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{S.button}</Link>
    </section>
  );
}
