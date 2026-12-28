'use client';

import { useState } from 'react';
import Link from 'next/link';
import RoofScene, { Pause } from '@/components/roof3d/RoofScene';
import { COMMERCIAL_SECTIONS } from '@/data/pages/commercialSections';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Commercial page's building planner (owner, December 23 2026; 3D models since December 28: components/roof3d/buildings.js): the picked building rises
// on its lot, with gold rings on the parts of the roof we look at first. Every building's words and link stay in the HTML. The button carries the
// choices to /start/ (buildingFromLink).
const P = COMMERCIAL_SECTIONS.planner;

export default function BuildingPlanner() {
  const [id, setId] = useState('office');
  const [touched, setTouched] = useState(false);
  const [keep, setKeep] = useState([]);
  const [held, setHeld] = useState(false);
  const [moving, setMoving] = useState(false);
  const pick = (next) => {
    setId(next);
    setTouched(true);
    setHeld(false);
    trackEvent('building_planner', { building: next });
  };
  const toggle = (k) => {
    setKeep(keep.includes(k) ? keep.filter((x) => x !== k) : [...keep, k]);
    setTouched(true);
  };
  const query = new URLSearchParams({ need: 'inspection', property: 'commercial', ...(touched && { building: id }), ...(keep.length && { keep: P.keep.filter((k) => keep.includes(k.id)).map((k) => k.id).join(',') }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="cm-h">
      <div className="container">
        <p className="st-label">{P.label}</p>
        <h2 id="cm-h">{P.heading}</h2>
        <p>{P.text}</p>
        <div className="cm-pick" role="group" aria-label={P.heading}>
          {P.buildings.map((b) => <button type="button" aria-pressed={id === b.id} onClick={() => pick(b.id)} key={b.id}>{b.label}</button>)}
        </div>
        <div className="cm-board">
          <RoofScene name="buildings" pic={`buildings-${id}`} state={id} held={held} onLive={setMoving} className="r3-building">
            {moving ? <Pause held={held} what="the building" onClick={() => setHeld(!held)} /> : null}
          </RoofScene>
          <div className="cm-side">
            <div aria-live="polite">
              {P.buildings.map((b) => (
                <div className="cm-words" hidden={b.id !== id} key={b.id}>
                  <h3>{P.first}</h3><p>{b.first}</p>
                  <h3>{P.plan}</h3><p>{b.plan}</p>
                  <Link className="cm-link" href={b.href}>{b.link}</Link>
                </div>
              ))}
            </div>
            <fieldset className="rp-material">
              <legend>{P.keepLabel}</legend>
              {P.keep.map((k) => <button type="button" aria-pressed={keep.includes(k.id)} onClick={() => toggle(k.id)} key={k.id}>{k.label}</button>)}
            </fieldset>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{P.button}</Link>
    </section>
  );
}
