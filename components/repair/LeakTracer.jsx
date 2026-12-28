'use client';

import { useState } from 'react';
import Link from 'next/link';
import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import { REPAIR_SECTIONS } from '@/data/pages/repairSections';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Roof Repair page's leak tracer (owner, December 23 2026): pick where the water shows up inside and a 3D house, cut open in the
// rain (components/roof3d/tracer.js), shows the way back to where it gets in; the time it is noticed changes the weather. It goes through the spots by
// itself until one is picked. Every spot's words and link stay in the HTML. The button carries the answers to /start/ (leakFromLink in data/start.js).
const T = REPAIR_SECTIONS.tracer;
export default function LeakTracer() {
  const t = useTour(T.spots.length, 7500); const { id } = T.spots[t.now];
  const [touched, setTouched] = useState(false);
  const [when, setWhen] = useState('');
  const query = new URLSearchParams({ need: 'repair', ...(touched && { leak: id }), ...(when && { when }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="lt-h">
      <div className="container" ref={t.ref}>
        <p className="st-label">{T.label}</p>
        <h2 id="lt-h">{T.heading}</h2>
        <p>{T.text}</p>
        <div className="cm-pick" role="group" aria-label={T.heading}>
          {T.spots.map((s, i) => (
            <button type="button" aria-pressed={id === s.id} onClick={() => { t.pick(i); setTouched(true); trackEvent('leak_tracer', { leak_spot: s.id }); }} key={s.id}>{s.label}<Bar on={i === t.now && t.run} ms={t.stay} /></button>
          ))}
        </div>
        <div className="cm-board">
          <RoofScene name="tracer" pic={`tracer-${when === 'dry' ? 'dry' : id}`} state={{ id, when }} held={t.held} onLive={t.onLive} className="r3-roof r3-trace">
            {t.moving ? <Pause held={t.held} what="the house" onClick={t.toggle} /> : null}
          </RoofScene>
          <div className="cm-side">
            <div aria-live={t.run ? 'off' : 'polite'}>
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
              {T.times.map((w) => <button type="button" aria-pressed={when === w.id} onClick={() => { t.pick(t.now); setWhen(when === w.id ? '' : w.id); }} key={w.id}>{w.label}</button>)}
            </fieldset>
            <p className="lt-when" aria-live="polite">{T.times.find((w) => w.id === when)?.text}</p>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{T.button}</Link>
    </section>
  );
}
