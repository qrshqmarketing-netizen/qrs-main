'use client';

import { useState } from 'react';
import Link from 'next/link';
import RoofScene, { Pause } from '@/components/roof3d/RoofScene';
import { REPLACEMENT_SECTIONS } from '@/data/pages/replacementSections';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Roof Replacement page's roof builder (owner, December 23 2026): pick a roof and see its layers pulled apart in 3D
// (components/roof3d/builder.js); tap a layer to read what it does. Every
// roof's layers and link stay in the HTML. The button carries the choices to /start/ (newRoofFromLink in data/start.js).
const B = REPLACEMENT_SECTIONS.builder;

export default function RoofBuilder() {
  const [want, setWant] = useState('shingle');
  const [touched, setTouched] = useState(false);
  const [now, setNow] = useState('');
  const [open, setOpen] = useState(0);
  const [held, setHeld] = useState(false);
  const [moving, setMoving] = useState(false);
  const roof = B.roofs.find((r) => r.id === want);
  const note = now && now !== 'Not sure' && (B.notes[now][want] || B.notes.same);
  const query = new URLSearchParams({ need: 'replacement', ...(touched && { want }), ...(now && { now }) });

  return (
    <section className="rs rs-planner cm-planner rb-planner own-band" aria-labelledby="rb-h">
      <div className="container">
        <p className="st-label">{B.label}</p>
        <h2 id="rb-h">{B.heading}</h2>
        <p>{B.text}</p>
        <div className="cm-pick" role="group" aria-label={B.wantLabel}>
          {B.roofs.map((r) => (
            <button type="button" aria-pressed={want === r.id} onClick={() => { setWant(r.id); setTouched(true); setOpen(0); trackEvent('roof_builder', { new_roof: r.id }); }} key={r.id}>{r.label}</button>
          ))}
        </div>
        <div className="cm-board">
          <RoofScene name="builder" pic={`builder-${want}-${open}`} phone={false} state={{ want, open }} held={held} onLive={setMoving} className="r3-stack">
            {/* a dot on every layer, for the mouse; the list beside it does the same for everyone */}
            {roof.layers.map((l, i) => <button type="button" data-layer="" tabIndex={-1} aria-hidden="true" className={`r3-dot${open === i ? ' is-open' : ''}`} onClick={() => setOpen(i)} key={i} />)}
            {moving ? <Pause held={held} what="the roof" onClick={() => setHeld(!held)} /> : null}
          </RoofScene>
          <div className="cm-side">
            {B.roofs.map((r) => (
              <div hidden={r.id !== want} key={r.id}>
                <ol className="rb-list" role="list">
                  {r.layers.map((l, i) => (
                    <li key={l.id}>
                      <h3><button type="button" aria-expanded={open === i} onClick={() => setOpen(i)}>{l.name}</button></h3>
                      <p hidden={open !== i}>{l.text}</p>
                    </li>
                  ))}
                </ol>
                <Link className="cm-link" href={r.href}>{r.link}</Link>
              </div>
            ))}
            <fieldset className="rp-material">
              <legend>{B.nowLabel}</legend>
              {B.now.map((n) => <button type="button" aria-pressed={now === n.id} onClick={() => setNow(now === n.id ? '' : n.id)} key={n.id}>{n.label}</button>)}
            </fieldset>
            <p className="rb-note" aria-live="polite">{note}</p>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{B.button}</Link>
    </section>
  );
}
