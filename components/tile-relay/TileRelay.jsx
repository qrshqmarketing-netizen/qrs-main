'use client';

import { useEffect, useRef, useState } from 'react';
import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import { TILE_RELAY } from '@/data/pages/tileRelay';
import '@/components/shingle/Shingle.css'; // the frame, the switch and the opening text (.sg-)
import './TileRelay.css';

// The Tile Lift & Relay page's own sections (owner, December 29 2026). Words: data/pages/tileRelay.js; scenes: components/roof3d/relayjob.js and relaymatch.js.
const { job, match } = TILE_RELAY;
const MS = [6500, 11500, 11500, 12500]; // long enough for the scene to walk to each step's end
const stepAt = (v) => { const i = job.steps.findIndex((s) => v <= s.at + 0.0001); return i < 0 ? job.steps.length - 1 : i; };

export function RunTheJob() {
  const t = useTour(job.steps.length, MS); const slider = useRef(null);
  const [drag, setDrag] = useState(null); // where the visitor left the slider; null while the steps play
  const [live, setLive] = useState(false);
  const now = drag === null ? t.now : stepAt(drag); const goal = drag ?? job.steps[t.now].at;
  // Without the live scene nothing else moves the thumb
  useEffect(() => { if (!live && drag === null && slider.current) { slider.current.value = goal * 100; slider.current.style.setProperty('--at', `${goal * 100}%`); } }, [live, drag, goal]);
  const slide = (e) => { const v = e.target.value / 100; e.target.dataset.held = '1'; e.target.style.setProperty('--at', `${v * 100}%`); t.pick(stepAt(v)); setDrag(v); };
  const pick = (i) => { delete slider.current.dataset.held; setDrag(null); t.pick(i); };
  const toggle = () => { delete slider.current.dataset.held; setDrag(null); t.toggle(); };
  return (
    <section className="ha rs rl-job" id="run-the-job" aria-labelledby="rl-job">
      <div className="container" ref={t.ref}>
        <div className="sg-studio-head">
          <div><p className="st-label">{job.label}</p><h2 id="rl-job"><Mark text={job.heading} /></h2></div>
          <p className="rs-sub">{job.text}</p>
        </div>
        <div className="sg-frame rl-frame">
          <RoofScene name="relayjob" pic={`relayjob-${now}`} state={goal} held={t.held} onLive={(m) => { setLive(m); t.onLive(m); }} className="r3-stage r3-studio">
            {t.moving ? <Pause held={t.held} what="the job" onClick={toggle} /> : null}
          </RoofScene>
        </div>
        <div className="rl-track">
          <input ref={slider} type="range" min="0" max="100" step="0.5" defaultValue="0" data-scrub="" aria-label={job.slider} aria-valuetext={job.steps[now].title} onInput={slide} onChange={() => {}} />
          {job.steps.slice(0, -1).map((s) => <i key={s.title} aria-hidden="true" style={{ left: `${s.at * 100}%` }} />)}
        </div>
        <ol className="rl-steps" role="list">
          {job.steps.map((s, i) => (
            <li key={s.title} className={i === now ? 'is-now' : undefined}>
              <h3><span aria-hidden="true">{i + 1}</span><button type="button" aria-pressed={i === now} onClick={() => pick(i)}>{s.title}</button></h3>
              <p>{s.text}</p>
              <Bar on={i === now && t.run} ms={t.stay} />
            </li>
          ))}
        </ol>
        <div className="rl-act"><SiteLink className="btn btn-gold" href="/start/?need=inspection&roofs=main&roof=Tile">{job.button} <ArrowRight /></SiteLink></div>
      </div>
    </section>
  );
}

export function StreetSide() {
  const t = useTour(match.sides.length, 11000); const side = match.sides[t.now];
  return (
    <section className="ha rs rs-gray rl-match" aria-labelledby="rl-match">
      <div className="container" ref={t.ref}>
        <div className="sg-split">
          <div className="rl-words">
            <p className="st-label">{match.label}</p>
            <h2 id="rl-match"><Mark text={match.heading} /></h2>
            <p>{match.text}</p>
            <div className="rl-sides" role="group" aria-label="Side of the house">
              {match.sides.map((s, i) => <button type="button" key={s.id} aria-pressed={i === t.now} onClick={() => t.pick(i)}><strong>{s.label}</strong><span>{s.text}</span></button>)}
            </div>
          </div>
          <RoofScene name="relaymatch" pic={`relaymatch-${side.id}`} state={side.id} held={t.held} onLive={t.onLive} className="r3-roof r3-jobs">
            {t.moving ? <Pause held={t.held} what="the home" onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
        <p className="cm-drawn">{match.drawn}</p>
      </div>
    </section>
  );
}
