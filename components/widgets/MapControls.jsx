'use client';

// Instant Quote, step 2: controls for Google's 3D view (lib/roof3d.js). A compass that shows the heading (drag it round to turn the
// view, tap it for north up), turn left/right (yaw), tilt up/down, zoom in/out, and three views: the starting view, straight down and
// a slow orbit. Buttons repeat while held. Keyboard, while the map has focus: arrows or A/D turn and W/S tilt, Q/E turn too, + and -
// zoom, R resets, T looks straight down, N points north, O starts or stops the orbit (Shift makes each step bigger). The mouse keeps
// Google's own controls: drag to move, right-drag or Ctrl/Shift-drag to turn and tilt, wheel to zoom.

import { useEffect, useRef, useState } from 'react';
import { cameraOf, homeCamera, nudgeCamera, orbitCamera, setCamera, takeControl } from '@/lib/roof3d';

const KEYS = [
  ['← → or A D', 'Turn the view'],
  ['↑ ↓ or W S', 'Tilt'],
  ['Q E', 'Turn by a quarter'],
  ['+ −', 'Zoom'],
  ['R', 'Back to the start'],
  ['T', 'Straight down'],
  ['N', 'North up'],
  ['O', 'Orbit on / off'],
];
const MOUSE = [
  ['Drag', 'Move around'],
  ['Right-drag, or Ctrl/Shift + drag', 'Turn and tilt'],
  ['Wheel or pinch', 'Zoom'],
  ['Drag the compass', 'Turn the view'],
];

function Hold({ label, step, repeat, children, className = '' }) {
  const timer = useRef(null);
  const fired = useRef(false);
  const stop = () => {
    clearTimeout(timer.current);
    clearInterval(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []);
  return (
    <button
      type="button"
      className={'mc-btn ' + className}
      aria-label={label}
      title={label}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        fired.current = false;
        stop();
        timer.current = setTimeout(() => {
          fired.current = true;
          timer.current = setInterval(repeat, 30);
        }, 320);
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onClick={() => {
        if (!fired.current) step();
        fired.current = false;
      }}
    >
      {children}
    </button>
  );
}

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
);

export default function MapControls({ host, wrap, active }) {
  const [cam, setCam] = useState(null);
  const [orbit, setOrbit] = useState(false);
  const [help, setHelp] = useState(false);
  const compass = useRef(null);
  const map = () => host.current?.__qrsMap3d || null;

  // Readouts follow the camera, whoever moves it
  useEffect(() => {
    if (!active) return;
    let m = null, t;
    const read = () => {
      m = map();
      const c = cameraOf(m);
      if (c) setCam((p) => (p && Math.round(p.heading) === Math.round(c.heading) && Math.round(p.tilt) === Math.round(c.tilt) && Math.round(p.range) === Math.round(c.range) ? p : c));
      if (m && !m.__qrsOrbit) setOrbit(false);
    };
    read();
    t = setInterval(read, 120);
    const evs = ['gmp-headingchange', 'gmp-tiltchange', 'gmp-rangechange'];
    const hook = setTimeout(() => {
      m = map();
      evs.forEach((e) => m?.addEventListener(e, read));
    }, 300);
    return () => {
      clearInterval(t);
      clearTimeout(hook);
      evs.forEach((e) => m?.removeEventListener(e, read));
    };
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  const turn = (deg, ms) => nudgeCamera(map(), { heading: deg }, ms);
  const tilt = (deg, ms) => nudgeCamera(map(), { tilt: deg }, ms);
  const zoom = (f, ms) => nudgeCamera(map(), { range: f }, ms);
  const toggleOrbit = () => setOrbit(orbitCamera(map(), !orbit));

  // Keyboard, while focus is on the map or its controls
  useEffect(() => {
    const el = wrap.current;
    if (!active || !el) return;
    if (!el.hasAttribute('tabindex')) el.tabIndex = 0;
    el.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight ArrowUp ArrowDown A D W S Q E + - R T N O');
    const key = (e) => {
      if (e.target.closest?.('.oe, input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
      const big = e.shiftKey ? 3 : 1;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const acts = {
        ArrowLeft: () => turn(-5 * big),
        a: () => turn(-5 * big),
        ArrowRight: () => turn(5 * big),
        d: () => turn(5 * big),
        ArrowUp: () => tilt(4 * big),
        w: () => tilt(4 * big),
        ArrowDown: () => tilt(-4 * big),
        s: () => tilt(-4 * big),
        q: () => turn(-90, 600),
        e: () => turn(90, 600),
        '+': () => zoom(1 / (1.12 * big)),
        '=': () => zoom(1 / (1.12 * big)),
        '-': () => zoom(1.12 * big),
        _: () => zoom(1.12 * big),
        r: () => { homeCamera(map()); setOrbit(false); },
        t: () => setCamera(map(), { tilt: 0 }),
        n: () => setCamera(map(), { heading: 0 }),
        o: toggleOrbit,
        '?': () => setHelp((h) => !h),
      };
      const fn = acts[k];
      if (!fn || (e.target.tagName === 'BUTTON' && (k === 'Enter' || k === ' '))) return;
      e.preventDefault();
      e.stopPropagation();
      fn();
    };
    el.addEventListener('keydown', key, true);
    // A drag on the map stops the orbit
    const down = (e) => {
      if (!e.target.closest?.('.mc')) {
        const m = map();
        if (m?.__qrsOrbit) { takeControl(m); setOrbit(false); }
      }
    };
    el.addEventListener('pointerdown', down, true);
    return () => {
      el.removeEventListener('keydown', key, true);
      el.removeEventListener('pointerdown', down, true);
    };
  }); // re-bound each render so the handlers see the current orbit state

  // Drag the compass round to turn the view
  const dragCompass = (e) => {
    const box = compass.current.getBoundingClientRect();
    const cx = box.left + box.width / 2, cy = box.top + box.height / 2;
    const angle = (ev) => (Math.atan2(ev.clientX - cx, cy - ev.clientY) * 180) / Math.PI;
    const start = angle(e), from = cameraOf(map())?.heading || 0;
    let moved = false;
    const move = (ev) => {
      const a = angle(ev) - start;
      if (Math.abs(a) > 2) moved = true;
      if (moved) setCamera(map(), { heading: from - a }, 0);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      if (!moved) setCamera(map(), { heading: 0 });
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  if (!active) return null;
  const h = Math.round(cam?.heading ?? 0);
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return (
    <div className="mc" role="toolbar" aria-label="3D view controls">
      <button
        type="button"
        className="mc-compass"
        ref={compass}
        onPointerDown={dragCompass}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setCamera(map(), { heading: 0 }))}
        aria-label={`Facing ${dirs[Math.round(h / 45) % 8]}, ${h} degrees. Drag to turn the view, tap for north up.`}
        title="Drag to turn · tap for north up"
      >
        <span className="mc-rose" style={{ transform: `rotate(${-h}deg)` }}>
          <i className="mc-n">N</i>
          <svg viewBox="0 0 40 40" aria-hidden="true"><path className="mc-needle-n" d="M20 5l4.5 15h-9z" /><path className="mc-needle-s" d="M20 35l-4.5-15h9z" /></svg>
        </span>
      </button>
      <div className="mc-group" aria-label="Turn">
        <Hold label="Turn left" step={() => turn(-15, 350)} repeat={() => turn(-2)}><Icon d="M9 7H4V2M4.5 7A8.5 8.5 0 1 1 3.6 14" /></Hold>
        <span className="mc-val" aria-hidden="true">{h}°</span>
        <Hold label="Turn right" step={() => turn(15, 350)} repeat={() => turn(2)}><Icon d="M15 7h5V2M19.5 7a8.5 8.5 0 1 0 .9 7" /></Hold>
      </div>
      <div className="mc-group" aria-label="Tilt">
        <Hold label="Tilt toward the horizon" step={() => tilt(10, 350)} repeat={() => tilt(1.5)}><Icon d="M5 15l7-7 7 7" /></Hold>
        <span className="mc-val" aria-hidden="true">{Math.round(cam?.tilt ?? 0)}°</span>
        <Hold label="Tilt toward straight down" step={() => tilt(-10, 350)} repeat={() => tilt(-1.5)}><Icon d="M5 9l7 7 7-7" /></Hold>
      </div>
      <div className="mc-group" aria-label="Zoom">
        <Hold label="Zoom in" step={() => zoom(0.75, 350)} repeat={() => zoom(0.97)}><Icon d="M12 5v14M5 12h14" /></Hold>
        <Hold label="Zoom out" step={() => zoom(1.33, 350)} repeat={() => zoom(1.03)}><Icon d="M5 12h14" /></Hold>
      </div>
      <div className="mc-group mc-views">
        <button type="button" className="mc-btn mc-txt" onClick={() => { homeCamera(map()); setOrbit(false); }} title="Back to the starting view (R)">Reset</button>
        <button type="button" className="mc-btn mc-txt" onClick={() => setCamera(map(), { tilt: 0 })} title="Look straight down (T)">Top</button>
        <button type="button" className={'mc-btn mc-txt' + (orbit ? ' is-on' : '')} aria-pressed={orbit} onClick={toggleOrbit} title="Circle the roof (O)">Orbit</button>
        <button type="button" className={'mc-btn mc-txt' + (help ? ' is-on' : '')} aria-expanded={help} onClick={() => setHelp((v) => !v)} title="Keyboard and mouse controls (?)" aria-label="Keyboard and mouse controls">?</button>
      </div>
      {help && (
        <div className="mc-help" role="note">
          <b>Keyboard</b> <small>(click the map first)</small>
          <dl>{KEYS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <b>Mouse and touch</b>
          <dl>{MOUSE.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <small>Shift makes every key step bigger. Hold a button to keep moving.</small>
        </div>
      )}
    </div>
  );
}
