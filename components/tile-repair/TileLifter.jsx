'use client';

import { useState } from 'react';
import Link from 'next/link';
import { START_PATH } from '@/data/start';
import { TILE_REPAIR } from '@/data/pages/tileRepair';
import { trackEvent } from '@/lib/tracking';

// The Tile Roof Repair page's opener (owner, December 24 2026): a drawn tile roof with a corner lifted off, so the layer underneath shows. What the
// visitor sees outside breaks tiles, what they see inside wets or tears the layer below. The button carries both to /start/ (tileFromLink, data/start.js).
const S = TILE_REPAIR.lifter;
const [W, H, ROWS, COLS] = [48, 50, 5, 10];
// The corner without tiles, wider toward the bottom right
const OPEN = (r, c) => c >= COLS - 1 - r;
const TILES = Array.from({ length: ROWS * COLS }, (_, i) => ({ r: Math.floor(i / COLS), c: i % COLS })).filter((t) => !OPEN(t.r, t.c));
const BROKEN = { fine: () => false, few: ({ r, c }) => ['1-3', '3-1'].includes(`${r}-${c}`), many: ({ r, c }) => (r * 5 + c * 3) % 7 < 3 };
const slipped = ({ r, c }) => r === 2 && c === 4;

function Tile({ t, see }) {
  const broken = BROKEN[see](t);
  const slip = see !== 'fine' && slipped(t);
  return (
    <g transform={`translate(${t.c * W} ${t.r * H + 6})`}>
      <g className={slip ? 'tp-slip' : undefined}>
        <path className={`tp-tile t${(t.r * 3 + t.c * 2) % 4}`} d="M3 -6H45V44Q24 58 3 44Z" />
        <path className="tp-shine" d="M17 -4V46" />
        {broken && <path className="tp-crack" d={(t.r + t.c) % 2 ? 'M8 14L22 22L18 32L34 38L31 50' : 'M36 2L25 14L32 24L16 34L20 49'} />}
      </g>
    </g>
  );
}

export default function TileLifter() {
  const [see, setSee] = useState('few');
  const [inside, setInside] = useState('leak');
  const [touched, setTouched] = useState(false);
  const pick = (set, id) => () => { set(id); setTouched(true); trackEvent('tile_lifter', { tile_answer: id }); };
  const answer = S.results[see][inside];
  const query = new URLSearchParams({ need: answer === 'check' ? 'inspection' : 'repair', ...(touched && { tile: see, inside }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="tp-lift">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="tp-lift">{S.heading}</h2>
        <p>{S.text}</p>
        <div className="cm-board">
          <svg className="tp-roof" viewBox="0 0 480 268" aria-hidden="true">
            <path className="tp-deck" d="M0 0H480V268H0Z" /><path className="tp-planks" d="M0 40H480M0 94H480M0 148H480M0 202H480M0 254H480" />
            <path className="tp-under" d="M0 0H480V120L452 140L458 172L430 190L434 222L404 268H0Z" /><path className="tp-lap" d="M300 88H480M240 168H456M180 240H420" />
            {inside === 'back' && <path className="tp-tear" d="M392 60L378 82L396 98L384 124M318 196L336 208L328 226L346 244" />}
            {inside !== 'dry' && <path className="tp-water" d="M388 70Q372 118 350 150T306 262" />}
            {TILES.map((t) => <Tile t={t} see={see} key={`${t.r}-${t.c}`} />)}
          </svg>
          <div className="cm-side">
            {[[S.seeLabel, S.see, see, setSee], [S.insideLabel, S.inside, inside, setInside]].map(([legend, items, value, set]) => (
              <fieldset className="rp-material" key={legend}>
                <legend>{legend}</legend>
                {items.map((i) => <button type="button" aria-pressed={i.id === value} onClick={pick(set, i.id)} key={i.id}>{i.label}</button>)}
              </fieldset>
            ))}
            <div className="tp-answer" aria-live="polite">
              {Object.entries(S.answers).map(([id, a]) => (
                <div className="cm-words" hidden={id !== answer} key={id}>
                  <h3>{a.title}</h3><p>{a.text}</p>
                  {a.link && <Link className="cm-link" href={a.link.href}>{a.link.label}</Link>}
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
