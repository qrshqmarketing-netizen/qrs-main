'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FLAT_REPAIR } from '@/data/pages/flatRepair';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Flat Roof Repair page's opener (owner, December 24 2026): a slider for how long the puddle stayed (about 48 hours is where normal ends) and where it
// sits, on a drawn flat roof. The button carries both to /start/ (puddleFromLink in data/start.js).
const S = FLAT_REPAIR.puddle;
// Each puddle, drawn full size, and the point it shrinks toward
const WATER = {
  middle: ['M192 118Q242 100 292 118Q242 138 192 118Z', '242px 119px'],
  drain: ['M96 118Q142 92 188 118Z', '142px 118px'],
  wall: ['M50 118V88Q92 96 122 118Z', '50px 118px'],
  unit: ['M372 118V88Q404 98 428 118Z', '372px 118px'],
};
const RING = { middle: [242, 116], drain: [142, 112], wall: [66, 108], unit: [388, 108] };

export default function PuddleTest() {
  const [time, setTime] = useState(3);
  const [place, setPlace] = useState('middle');
  const [touched, setTouched] = useState(false);
  const now = S.times[time];
  const query = new URLSearchParams({ need: time < 2 ? 'inspection' : 'repair', ...(touched && { puddle: place, stays: now.id }) });
  const [path, origin] = WATER[place];
  const [x, y] = RING[place];

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="fr-puddle">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="fr-puddle">{S.heading}</h2>
        <p>{S.text}</p>
        <div className="cm-board">
          <div>
            <svg className="fr-house" viewBox="0 0 480 270" aria-hidden="true">
              <path className="cm-fill" d="M42 134H438V256H42Z" /><path className="cm-line" d="M42 160H438" />
              <path className="cm-glass" d="M84 184H150V226H84ZM117 184V226M330 184H396V226H330ZM363 184V226" /><path className="cm-fill" d="M216 256V190H262V256Z" />
              <path className="fr-top" d="M50 118H190Q242 132 294 118H430V136H50Z" />
              <path className="cm-roof" d="M34 72H52V138H34ZM428 72H446V138H428ZM30 66H56V74H30ZM424 66H450V74H424Z" />
              <path className="fr-pipe" d="M134 120V150H150V120" /><path className="cm-fill" d="M306 60H372V110H306ZM312 110H366V118H312Z" /><path className="cm-thin" d="M316 72H362M316 82H362M316 92H362" />
              <g key={place} className="fr-water" style={{ transformOrigin: origin, transform: `scale(${[0.28, 0.5, 0.75, 1][time]})` }}><path d={path} /></g>
              {place === 'drain' && <path className="fr-leaf" d="M128 116Q134 106 140 116ZM144 117Q150 106 157 116ZM136 112Q143 103 149 112Z" />}
              {time === 3 && <><path className="fr-drip" d={`M${x} 124L${x + (x > 300 ? -44 : 44)} 158`} /><path className="fr-stain" d={`M${x + (x > 300 ? -62 : 26)} 161Q${x + (x > 300 ? -44 : 44)} 176 ${x + (x > 300 ? -26 : 62)} 161Z`} /></>}
              <circle className="cm-ring" cx={x} cy={y} r="42" />
              <path className="cm-ground" d="M0 257H480" />
            </svg>
            <label className="fr-slide">
              <span>{S.timeLabel}</span>
              <input type="range" min="0" max="3" step="1" value={time} aria-valuetext={now.label} onChange={(e) => { setTime(+e.target.value); setTouched(true); trackEvent('puddle_test', { puddle_answer: S.times[+e.target.value].id }); }} />
            </label>
            <ol className="fr-ticks" role="list" aria-hidden="true">{S.times.map((t, i) => <li className={i === time ? 'is-on' : undefined} key={t.id}>{t.label}</li>)}</ol>
          </div>
          <div className="cm-side">
            <div className="fr-says" aria-live="polite">
              {S.times.map((t, i) => <div className="cm-words" hidden={i !== time} key={t.id}><h3>{t.title}</h3><p>{t.text}</p></div>)}
            </div>
            <fieldset className="rp-material">
              <legend>{S.placeLabel}</legend>
              {S.places.map((p) => <button type="button" aria-pressed={p.id === place} onClick={() => { setPlace(p.id); setTouched(true); trackEvent('puddle_test', { puddle_answer: p.id }); }} key={p.id}>{p.label}</button>)}
            </fieldset>
            <div className="fr-place" aria-live="polite">
              {S.places.map((p) => (
                <div className="cm-words" hidden={p.id !== place} key={p.id}>
                  <h3>{S.why}</h3><p>{p.cause}</p>
                  <h3>{S.how}</h3><p>{p.fix}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{S.button}</Link>
    </section>
  );
}
