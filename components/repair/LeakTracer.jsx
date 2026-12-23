'use client';

import { useState } from 'react';
import Link from 'next/link';
import { REPAIR_SECTIONS } from '@/data/pages/repairSections';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Roof Repair page's leak tracer (owner, December 23 2026): pick where the water shows up inside and the house, cut open, shows the way back to
// where it gets in. Every spot's words and link stay in the HTML. The button carries the answers to /start/ (leakFromLink in data/start.js).
const T = REPAIR_SECTIONS.tracer;
// in: where the water gets in; run: its way to the stain; at: the stain on the ceiling (or down the wall)
const TRACE = {
  middle: { in: [372, 88], run: 'M372 96L492 180V226', at: [492, 228] },
  chimney: { in: [285, 90], run: 'M283 100L234 134V226', at: [234, 228] },
  skylight: { in: [187, 160], run: 'M190 168V226', at: [200, 228] },
  light: { in: [372, 88], run: 'M372 96L430 137V226', at: [430, 228] },
  wall: { in: [124, 278], run: 'M118 292V352', wall: [118, 352] },
  flat: { in: [741, 258], run: 'M738 270H640V290', at: [640, 292] },
};

export default function LeakTracer() {
  const [id, setId] = useState('middle');
  const [touched, setTouched] = useState(false);
  const [when, setWhen] = useState('');
  const t = TRACE[id];
  const query = new URLSearchParams({ need: 'repair', ...(touched && { leak: id }), ...(when && { when }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="lt-h">
      <div className="container">
        <p className="st-label">{T.label}</p>
        <h2 id="lt-h">{T.heading}</h2>
        <p>{T.text}</p>
        <div className="cm-pick" role="group" aria-label={T.heading}>
          {T.spots.map((s) => (
            <button type="button" aria-pressed={id === s.id} onClick={() => { setId(s.id); setTouched(true); trackEvent('leak_tracer', { leak_spot: s.id }); }} key={s.id}>{s.label}</button>
          ))}
        </div>
        <div className="cm-board">
          <svg className="lt-house" viewBox="0 0 780 424" aria-hidden="true">
            <path className="cm-ground" d="M0 410H780" />
            {/* the main house, its attic and rooms */}
            <path className="cm-fill" d="M124 214H536V410H124Z" />
            <path className="lt-attic" d="M116 214L330 64L544 214V228H116Z" />
            <path className="cm-line" d="M124 228H536M330 228V410" />
            <path className="cm-thin" d="M222 140V214M330 64V214M438 140V214M124 214H536" />
            <path className="cm-roof" d="M92 226L330 58L568 226L562 235L330 72L98 235Z" />
            {/* the lower roof on the left, the flat addition on the right */}
            <path className="cm-fill" d="M34 326L124 284V410H34Z" /><path className="cm-roof" d="M12 332L124 280V290L16 341Z" />
            <path className="cm-fill" d="M536 292H756V410H536Z" /><path className="cm-roof" d="M536 264H744V240H760V292H536Z" /><path className="lt-seam" d="M610 264V276M676 264V276" />
            {/* chimney, skylight and vent */}
            <path className="cm-fill" d="M250 118V34H282V95Z" /><path className="cm-roof" d="M245 34H287V24H245Z" /><path className="cm-thin" d="M250 52H282M250 70H282M250 88H282M266 34V52M258 52V70M274 52V70M266 70V88" />
            <path className="cm-glass" d="M144 180L182 153L188 162L150 189Z" /><path className="cm-line" d="M152 192V228M188 168V228" />
            <path className="cm-line" d="M366 82V52H378V90M362 52H382" />
            {/* rooms */}
            <path className="cm-line" d="M430 228V250M414 268Q416 250 430 250T446 268Z" />
            <path className="cm-glass" d="M392 290H470V350H392ZM431 290V350M150 270H206V330H150ZM178 270V330M590 326H700V376H590ZM645 326V376" />
            <path className="cm-line" d="M236 410V312H296V410" /><circle className="cm-line" cx="286" cy="364" r="2" />
            {/* the trace */}
            <g key={id}>
              {t.at ? <path className="lt-stain" d={`M${t.at[0] - 38} ${t.at[1]}q12 17 38 15t38 -15Z`} /> : <path className="lt-stain" d={`M${t.wall[0] + 5} ${t.wall[1] - 40}q-16 12 -14 40t14 34Z`} />}
              <path className="lt-run" d={t.run} pathLength="100" />
              <circle className="cm-ring" cx={t.in[0]} cy={t.in[1]} r="21" />
            </g>
          </svg>
          <div className="cm-side">
            <div aria-live="polite">
              {T.spots.map((s) => (
                <div className="cm-words" hidden={s.id !== id} key={s.id}>
                  <h3>{T.from}</h3><p>{s.from}</p>
                  <h3>{T.check}</h3><p>{s.check}</p>
                  <Link className="cm-link" href={s.href}>{s.link}</Link>
                </div>
              ))}
            </div>
            <fieldset className="rp-material">
              <legend>{T.whenLabel}</legend>
              {T.times.map((w) => <button type="button" aria-pressed={when === w.id} onClick={() => setWhen(when === w.id ? '' : w.id)} key={w.id}>{w.label}</button>)}
            </fieldset>
            <p className="lt-when" aria-live="polite">{T.times.find((w) => w.id === when)?.text}</p>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{T.button}</Link>
    </section>
  );
}
