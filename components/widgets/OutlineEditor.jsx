'use client';

// Instant Quote, step 2: fix the traced roof outline by hand on Google's top-down picture of the roof. Drag a corner to move it,
// drag a small gold "+" between two corners to add one, select a corner and press Remove (or Delete) to take it away. Save sends the
// points back in picture pixels; InstantQuote.jsx turns them into map points and scales the roof size by the change in area.

import { useEffect, useMemo, useRef, useState } from 'react';
import { paintPicture, ringArea, simplify } from '@/lib/roofImagery';

const FT2 = 10.7639;

// The traced outline follows the mask pixel by pixel; for hand editing it is cut down to its real corners (about 1 m tolerance)
const corners = (pic, pts) => simplify(pts, 1 / pic.pixelM).map((p) => [...p]);

export default function OutlineEditor({ picture, start, original, edited, onSave, onCancel }) {
  const [pts, setPts] = useState(() => (edited ? start.map((p) => [...p]) : corners(picture, start)));
  const [k, setK] = useState(1); // picture pixels per screen pixel, so the handles keep one size on screen
  const [sel, setSel] = useState(null);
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

  const down = (i, insert) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    let idx = i;
    if (insert) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      idx = i + 1;
      setPts((p) => [...p.slice(0, idx), [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ...p.slice(idx)]);
    }
    setSel(idx);
    drag.current = idx;
  };
  const move = (e) => {
    if (drag.current == null) return;
    const p = toPic(e);
    if (!p) return;
    setPts((list) => list.map((q, k) => (k === drag.current ? p : q)));
  };
  const up = () => (drag.current = null);

  const remove = () => {
    if (sel == null || pts.length <= 3) return;
    setPts((p) => p.filter((_, k) => k !== sel));
    setSel(null);
  };

  useEffect(() => {
    const key = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && sel != null && e.target?.tagName !== 'INPUT') {
        e.preventDefault();
        remove();
      }
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  const nudge = (i) => (e) => {
    const step = e.shiftKey ? 10 : 2;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    setPts((list) => list.map((q, k) => (k === i ? [q[0] + d[0], q[1] + d[1]] : q)));
  };

  const area = useMemo(() => ringArea(pts), [pts]);
  const before = useMemo(() => ringArea(original), [original]);
  const footprint = Math.round(area * picture.pixelM * picture.pixelM * FT2);
  const change = before ? Math.round((area / before - 1) * 100) : 0;

  return (
    <div className="oe" role="dialog" aria-label="Adjust the roof outline">
      <div className="oe-stage">
        <div className="oe-frame">
          {src && <img src={src} alt="Your roof from above" draggable="false" />}
          <svg ref={svg} viewBox={`0 0 ${picture.w} ${picture.h}`} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerDown={() => setSel(null)}>
            <polygon points={pts.map((p) => p.join(',')).join(' ')} className="oe-poly" />
            {pts.map((a, i) => {
              const b = pts[(i + 1) % pts.length];
              return (
                <g key={'m' + i} className="oe-mid" onPointerDown={down(i, true)}>
                  <circle cx={(a[0] + b[0]) / 2} cy={(a[1] + b[1]) / 2} r={r * 0.75} />
                  <text x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2} dy="0.35em" style={{ fontSize: r * 1.3 }}>+</text>
                </g>
              );
            })}
            {pts.map((p, i) => (
              <circle
                key={'c' + i}
                cx={p[0]}
                cy={p[1]}
                r={r}
                className={'oe-pt' + (sel === i ? ' is-sel' : '')}
                tabIndex={0}
                role="button"
                aria-label={'Corner ' + (i + 1) + '. Arrow keys move it.'}
                onPointerDown={down(i, false)}
                onFocus={() => setSel(i)}
                onKeyDown={nudge(i)}
              />
            ))}
          </svg>
        </div>
      </div>
      <div className="oe-bar">
        <p className="oe-help">
          Drag a corner to move it. Drag a <b>+</b> to add a corner. Select one and press Remove to delete it.
          <span className="oe-num">
            Footprint {footprint.toLocaleString('en-US')} sq ft{change ? ` (${change > 0 ? '+' : ''}${change}%)` : ''}
          </span>
        </p>
        <div className="oe-btns">
          <button type="button" className="oe-btn" onClick={remove} disabled={sel == null || pts.length <= 3}>Remove corner</button>
          <button type="button" className="oe-btn" onClick={() => { setPts(corners(picture, original)); setSel(null); }}>Reset</button>
          <button type="button" className="oe-btn" onClick={onCancel}>Cancel</button>
          <button type="button" className="oe-btn oe-save" onClick={() => onSave(pts)} disabled={pts.length < 3 || area < 10}>Save outline</button>
        </div>
      </div>
    </div>
  );
}
