'use client';

// Instant Quote, step 2: fix the traced roof outline by hand on Google's top-down picture of the roof. Drag a corner to move it,
// drag a small gold "+" between two corners to add one, select a corner and press Remove (or Delete) to take it away. Save sends the
// points back in picture pixels; InstantQuote.jsx turns them into map points and scales the roof size by the change in area.
// "Add a cut-out" then a tap inside the outline drops a square hole (a courtyard, a light well, an open patio) that is taken off the
// area; its corners move, add and go like the outline's, and "Remove cut-out" deletes the selected one.

import { useEffect, useMemo, useRef, useState } from 'react';
import { paintPicture, ringArea, simplify } from '@/lib/roofImagery';

const FT2 = 10.7639;

// The traced outline follows the mask pixel by pixel; for hand editing it is cut down to its real corners (about 1 m tolerance)
const corners = (pic, pts) => simplify(pts, 1 / pic.pixelM).map((p) => [...p]);

export default function OutlineEditor({ picture, start, startHoles = [], original, edited, onSave, onCancel }) {
  // rings[0] is the outline, the rest are cut-outs
  const [rings, setRings] = useState(() => [edited ? start.map((p) => [...p]) : corners(picture, start), ...startHoles.map((h) => h.map((p) => [...p]))]);
  const [sel, setSel] = useState(null); // { r, i }
  const [placing, setPlacing] = useState(false);
  const [k, setK] = useState(1); // picture pixels per screen pixel, so the handles keep one size on screen
  const [src, setSrc] = useState(null);
  const svg = useRef(null);
  const drag = useRef(null);

  useEffect(() => {
    setSrc(paintPicture(picture, null).toDataURL('image/jpeg', 0.9));
  }, [picture]);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const fit = () => {
      const b = el.getBoundingClientRect();
      if (b.width && b.height) setK(Math.max(picture.w / b.width, picture.h / b.height));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [picture]);
  const r = 7 * k; // handle radius: 7 screen pixels

  const toPic = (e) => {
    const m = svg.current.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return [Math.min(picture.w, Math.max(0, p.x)), Math.min(picture.h, Math.max(0, p.y))];
  };
  const setRing = (ri, fn) => setRings((all) => all.map((ring, j) => (j === ri ? fn(ring) : ring)));

  const down = (ri, i, insert) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    let idx = i;
    if (insert) {
      const ring = rings[ri];
      const a = ring[i], b = ring[(i + 1) % ring.length];
      idx = i + 1;
      setRing(ri, (p) => [...p.slice(0, idx), [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ...p.slice(idx)]);
    }
    setSel({ r: ri, i: idx });
    drag.current = { r: ri, i: idx };
  };
  const move = (e) => {
    if (!drag.current) return;
    const p = toPic(e);
    if (!p) return;
    const { r: ri, i } = drag.current;
    setRing(ri, (list) => list.map((q, j) => (j === i ? p : q)));
  };
  const up = () => (drag.current = null);

  // A tap on the picture: drops a cut-out while placing one, else clears the selection
  const tap = (e) => {
    if (!placing) return setSel(null);
    const p = toPic(e);
    if (!p) return;
    const half = Math.max(8, 1.5 / picture.pixelM); // a 3 m square to start
    const hole = [[p[0] - half, p[1] - half], [p[0] + half, p[1] - half], [p[0] + half, p[1] + half], [p[0] - half, p[1] + half]];
    setRings((all) => [...all, hole]);
    setSel({ r: rings.length, i: 0 });
    setPlacing(false);
  };

  const removeCorner = () => {
    if (!sel || rings[sel.r].length <= 3) return;
    setRing(sel.r, (p) => p.filter((_, j) => j !== sel.i));
    setSel(null);
  };
  const removeHole = () => {
    if (!sel || sel.r === 0) return;
    setRings((all) => all.filter((_, j) => j !== sel.r));
    setSel(null);
  };

  useEffect(() => {
    const key = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && sel && e.target?.tagName !== 'INPUT') {
        e.preventDefault();
        removeCorner();
      }
      if (e.key === 'Escape') (placing ? setPlacing(false) : onCancel());
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  const nudge = (ri, i) => (e) => {
    const step = e.shiftKey ? 10 : 2;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    e.stopPropagation();
    setRing(ri, (list) => list.map((q, j) => (j === i ? [q[0] + d[0], q[1] + d[1]] : q)));
  };

  const outer = rings[0];
  const holes = rings.slice(1);
  const cut = useMemo(() => holes.reduce((a, h) => a + ringArea(h), 0), [rings]); // eslint-disable-line react-hooks/exhaustive-deps
  const area = useMemo(() => Math.max(0, ringArea(outer) - cut), [rings, cut]); // eslint-disable-line react-hooks/exhaustive-deps
  const before = useMemo(() => ringArea(original), [original]);
  const sq = picture.pixelM * picture.pixelM * FT2;
  const change = before ? Math.round((area / before - 1) * 100) : 0;
  const path = (pts) => 'M' + pts.map((p) => p.join(' ')).join('L') + 'Z';

  return (
    <div className={'oe' + (placing ? ' is-placing' : '')} role="dialog" aria-label="Adjust the roof outline">
      <div className="oe-stage">
        <div className="oe-frame">
          {src && <img src={src} alt="Your roof from above" draggable="false" />}
          <svg ref={svg} viewBox={`0 0 ${picture.w} ${picture.h}`} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerDown={tap}>
            <path d={rings.filter((x) => x.length > 2).map(path).join(' ')} className="oe-poly" fillRule="evenodd" />
            {holes.map((h, j) => <path key={'h' + j} d={path(h)} className={'oe-hole' + (sel?.r === j + 1 ? ' is-sel' : '')} />)}
            {rings.map((ring, ri) => ring.map((a, i) => {
              const b = ring[(i + 1) % ring.length];
              return (
                <g key={'m' + ri + '-' + i} className="oe-mid" onPointerDown={down(ri, i, true)}>
                  <circle cx={(a[0] + b[0]) / 2} cy={(a[1] + b[1]) / 2} r={r * 0.75} />
                  <text x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2} dy="0.35em" style={{ fontSize: r * 1.3 }}>+</text>
                </g>
              );
            }))}
            {rings.map((ring, ri) => ring.map((p, i) => (
              <circle
                key={'c' + ri + '-' + i}
                cx={p[0]}
                cy={p[1]}
                r={r}
                className={'oe-pt' + (ri ? ' oe-pt-hole' : '') + (sel?.r === ri && sel?.i === i ? ' is-sel' : '')}
                tabIndex={0}
                role="button"
                aria-label={(ri ? 'Cut-out ' + ri + ', corner ' : 'Corner ') + (i + 1) + '. Arrow keys move it.'}
                onPointerDown={down(ri, i, false)}
                onFocus={() => setSel({ r: ri, i })}
                onKeyDown={nudge(ri, i)}
              />
            )))}
          </svg>
        </div>
      </div>
      <div className="oe-bar">
        <p className="oe-help">
          {placing
            ? 'Tap inside the outline where the open area is (a courtyard, a light well, an open patio). Esc cancels.'
            : <>Drag a corner to move it. Drag a <b>+</b> to add a corner. Select one and press Remove to delete it.</>}
          <span className="oe-num">
            Roof {Math.round(area * sq).toLocaleString('en-US')} sq ft from above
            {cut ? ` (outline ${Math.round(ringArea(outer) * sq).toLocaleString('en-US')} minus ${Math.round(cut * sq).toLocaleString('en-US')} cut out)` : ''}
            {change ? ` · ${change > 0 ? '+' : ''}${change}%` : ''}
          </span>
        </p>
        <div className="oe-btns">
          <button type="button" className={'oe-btn oe-cut' + (placing ? ' is-on' : '')} aria-pressed={placing} onClick={() => setPlacing((v) => !v)}>
            {placing ? 'Cancel cut-out' : 'Add a cut-out'}
          </button>
          {sel?.r > 0 && <button type="button" className="oe-btn" onClick={removeHole}>Remove cut-out</button>}
          <button type="button" className="oe-btn" onClick={removeCorner} disabled={!sel || rings[sel.r]?.length <= 3}>Remove corner</button>
          <button type="button" className="oe-btn" onClick={() => { setRings([corners(picture, original)]); setSel(null); setPlacing(false); }}>Reset</button>
          <button type="button" className="oe-btn" onClick={onCancel}>Cancel</button>
          <button type="button" className="oe-btn oe-save" onClick={() => onSave(outer, holes.filter((h) => h.length > 2))} disabled={outer.length < 3 || area < 10}>Save outline</button>
        </div>
      </div>
    </div>
  );
}
