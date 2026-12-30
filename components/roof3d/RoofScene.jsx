'use client';

import { useEffect, useRef, useState } from 'react';
import './RoofScene.css';

// One 3D scene of the Residential, Commercial, Roof Repair, Roof Replacement, Roof Inspection, Shingle, Tile or Flat Roofing page (owner, December 28 2026): a still picture first (`pic`, drawn by the same scene: scripts/roof3d/), then the
// live scene over it once it scrolls near; stage.js and the scene's own file are fetched only then. Without WebGL the pictures stay and still follow
// what is picked. With reduced motion a scene is drawn once per change and nothing moves by itself. `state` is what the visitor picked; `phone`: the
// picture has a phone shape too (`-s`).
const LOAD = { planner: () => import('./planner'), samples: () => import('./samples'), signs: () => import('./signs'), answers: () => import('./answers'),
  buildings: () => import('./buildings'), leaks: () => import('./leaks'), phases: () => import('./phases'), papers: () => import('./papers'), partner: () => import('./partner'),
  tracer: () => import('./tracer'), joint: () => import('./joint'), urgency: () => import('./urgency'), fixes: () => import('./fixes'), homeleaks: () => import('./homeleaks'), verdict: () => import('./verdict'),
  builder: () => import('./builder'), tearoff: () => import('./tearoff'), homes: () => import('./homes'), days: () => import('./days'), place: () => import('./place'), price: () => import('./price'),
  scan: () => import('./scan'), checks: () => import('./checks'), visit: () => import('./visit'),
  tarp: () => import('./tarp'), firsthour: () => import('./firsthour'), rescue: () => import('./rescue'),
  community: () => import('./community'), collection: () => import('./collection'), board: () => import('./board'),
  fan: () => import('./fan'), studio: () => import('./studio'), system: () => import('./system'), jobs: () => import('./jobs'),
  tilelift: () => import('./tilelift'), villa: () => import('./villa'), tilesystem: () => import('./tilesystem'), tilejobs: () => import('./tilejobs'),
  flatflow: () => import('./flatflow'), flatplaces: () => import('./flatplaces'), flatsystem: () => import('./flatsystem'), flatjobs: () => import('./flatjobs'),
  relayswap: () => import('./relayswap'), relaychoice: () => import('./relaychoice'), relayjob: () => import('./relayjob'), relaymatch: () => import('./relaymatch'),
  tplift: () => import('./tplift'), tpleaks: () => import('./tpleaks'), tpfoot: () => import('./tpfoot'), tpshape: () => import('./tpshape'), tpedge: () => import('./tpedge'), tpsteps: () => import('./tpsteps'), tpjoin: () => import('./tpjoin'), tpsizes: () => import('./tpsizes'),
  careyear: () => import('./careyear'), carewear: () => import('./carewear'), carehome: () => import('./carehome'), carevisit: () => import('./carevisit'),
  torchroll: () => import('./torchroll'), torchjob: () => import('./torchjob'), torchspots: () => import('./torchspots'), torchcap: () => import('./torchcap'),
  coolstreet: () => import('./coolstreet'), coolhow: () => import('./coolhow'), coolgrain: () => import('./coolgrain'), coolpermit: () => import('./coolpermit'),
  cropen: () => import('./cropen'), crjob: () => import('./crjob'), crverdict: () => import('./crverdict'), craround: () => import('./craround') };
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function RoofScene({ name, pic = name, phone = true, state = 0, held = false, onLive, className = '', children }) {
  const box = useRef(null); const canvas = useRef(null); const live = useRef(null);
  const now = useRef({}); now.current = { state, held, onLive };
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = box.current; const still = calm(); let gone = false, started = false, seen = false;
    const start = async () => {
      if (started) return; started = true;
      try {
        const [{ stage }, scene] = await Promise.all([import('./stage'), LOAD[name]()]);
        if (gone) return;
        const s = await stage().add(canvas.current, scene.default, {
          still, state: now.current.state, after: (sc, w, h) => sc.pins?.(w, h, el),
          onLive: () => { setShown(true); now.current.onLive?.(!still); }, onLost: () => { live.current = null; started = false; setShown(false); },
        });
        if (!s) return;
        if (gone) { s.remove(); return; }
        live.current = s; s.set(now.current.state); s.hold(now.current.held); s.show(seen);
      } catch { /* no WebGL here: the pictures stay */ }
    };
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); start(); } }, { rootMargin: '600px 0px' });
    const on = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) start(); live.current?.show(seen); }, { rootMargin: '40px 0px' });
    const size = new ResizeObserver(() => live.current?.resize());
    near.observe(el); on.observe(el); size.observe(el);
    const move = (e) => { if (e.pointerType !== 'mouse' || still) return; const b = el.getBoundingClientRect(); live.current?.point(((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1); };
    const leave = () => live.current?.point(0, 0);
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
    return () => { gone = true; near.disconnect(); on.disconnect(); size.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); live.current?.remove(); live.current = null; };
  }, [name]);

  useEffect(() => { live.current?.hold(held); }, [held]);
  const key = JSON.stringify(state);
  useEffect(() => { live.current?.set(now.current.state); }, [key]);

  // Once the scene is live its picture stays as it was, so nothing more is downloaded
  const kept = useRef(pic); if (!shown) kept.current = pic;
  const src = `/images/roof3d/${kept.current}`;
  return (
    <div className={`r3 ${className}`} ref={box} data-live={shown || undefined}>
      <picture>{phone ? <source media="(max-width: 620px)" srcSet={`${src}-s.webp`} /> : null}<img src={`${src}.webp`} alt="" loading="lazy" decoding="async" /></picture>
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </div>
  );
}

// The small Pause button in a scene's corner
export function Pause({ held, onClick, what }) {
  return <button type="button" className="r3-pause" onClick={onClick}><i aria-hidden="true" data-held={held || undefined} />{held ? 'Play' : 'Pause'}<span className="sr-only"> {what}</span></button>;
}

// A scene that plays by itself, with its own Pause
export function Live({ what, ...scene }) {
  const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  return <RoofScene {...scene} held={held} onLive={setMoving}>{moving ? <Pause held={held} what={what} onClick={() => setHeld(!held)} /> : null}</RoofScene>;
}

// On a phone the picked line can be far below its scene: bring the scene back into view
function show(el) {
  const s = el.querySelector('.r3-stage, .r3-roof'); if (!s) return;
  const b = s.getBoundingClientRect(); const seen = Math.min(b.bottom, innerHeight) - Math.max(b.top, 70);
  if (seen < b.height * 0.45) s.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' });
}

// A tour through `count` steps while its element is on screen: each stays `ms` (one number or one each). Picking one ends the tour; the button stops the
// picture too.
export function useTour(count, ms, first = 0) {
  const ref = useRef(null); const [now, setNow] = useState(first); const [auto, setAuto] = useState(false); const [held, setHeld] = useState(false); const [seen, setSeen] = useState(false); const [moving, setMoving] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 }); io.observe(ref.current); return () => io.disconnect(); }, []);
  const run = auto && seen && !held; const stay = Array.isArray(ms) ? ms[now] : ms;
  useEffect(() => { if (!run) return undefined; const t = setTimeout(() => setNow((n) => (n + 1) % count), stay); return () => clearTimeout(t); }, [run, now, count, stay]);
  return {
    ref, now, held, run, moving, stay, onLive: (m) => { setMoving(m); setAuto(m); },
    pick: (n) => { setNow(n); setAuto(false); setHeld(false); show(ref.current); }, toggle: () => { if (held) { setHeld(false); setAuto(true); } else setHeld(true); },
  };
}
export const Bar = ({ on, ms }) => (on ? <i className="r3-bar" aria-hidden="true" style={{ animationDuration: `${ms}ms` }} /> : null);
