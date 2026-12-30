'use client';

import { useState } from 'react';
import Link from 'next/link';
import RoofScene, { Pause } from '@/components/roof3d/RoofScene';
import { START_PATH } from '@/data/start';
import { TILE_REPAIR } from '@/data/pages/tileRepair';
import { trackEvent } from '@/lib/tracking';

// The Tile Roof Repair page's opener (owner, December 24 2026; in 3D since December 30 2026): a room under its own tile roof, cut open. What the visitor sees outside
// breaks tiles, what they see inside tears the layer below and leaks into the room (components/roof3d/tplift.js). The button carries both to the request window
// (tileFromLink, data/start.js).
const S = TILE_REPAIR.lifter;

export default function TileLifter() {
  const [see, setSee] = useState('few');
  const [inside, setInside] = useState('leak');
  const [touched, setTouched] = useState(false); const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  const pick = (set, id) => () => { set(id); setTouched(true); setHeld(false); trackEvent('tile_lifter', { tile_answer: id }); };
  const answer = S.results[see][inside];
  const query = new URLSearchParams({ need: answer === 'check' ? 'inspection' : 'repair', ...(touched && { tile: see, inside }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="tp-lift">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="tp-lift">{S.heading}</h2>
        <p>{S.text}</p>
        <div className="cm-board">
          <RoofScene name="tplift" pic={`tplift-${see}-${inside}`} state={{ see, inside }} held={held} onLive={setMoving} className="r3-roof r3-trace">
            {moving ? <Pause held={held} what="the roof" onClick={() => setHeld(!held)} /> : null}
          </RoofScene>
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
