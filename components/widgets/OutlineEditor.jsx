'use client';

// Instant Quote, step 2: fix the traced roof outline by hand on Google's top-down picture of the roof. Drag a corner to move it,
// drag a small gold "+" between two corners to add one, select a corner and press Remove (or Delete) to take it away. Save sends the
// points back in picture pixels; InstantQuote.jsx turns them into map points and scales the roof size by the change in area.
// "Add a cut-out" then a tap inside the outline drops a square hole (a courtyard, a light well, an open patio) that is taken off the
// area; its corners move, add and go like the outline's, and "Remove cut-out" deletes the selected one.
// Material sections (owner, December 8 2026): "Main roof" sets what most of the roof is (Shingle, Tile or Flat); "Add a section" then a
// tap drops a square for a part of another material (a torch-down flat section on a shingle roof) whose material is picked below.
// Its area is taken from the main roof's, and the estimate prices each material on its own share.
// Other buildings (owner, December 8 2026): "Add a building" then a tap drops a square for a roof the tracing missed (a detached
// garage, an ADU) anywhere on the picture; its material is picked like a section's and its area is added to the roof.

import { useEffect, useMemo, useRef, useState } from 'react';
import { paintPicture, ringArea, simplify } from '@/lib/roofImagery';

const FT2 = 10.7639;

// The traced outline follows the mask pixel by pixel; for hand editing it is cut down to its real corners (about 1 m tolerance)
const corners = (pic, pts) => simplify(pts, 1 / pic.pixelM).map((p) => [...p]);
const MATS = ['Shingle', 'Tile', 'Flat'];
// A ring's tag: 'hole' (cut-out), a material (section inside the outline) or 'x:<material>' (another building)
const isExtra = (t) => typeof t === 'string' && t.startsWith('x:');
const matOf = (t) => (isExtra(t) ? t.slice(2) : t);

export default function OutlineEditor({ picture, start, startHoles = [], startSections = [], startExtras = [], startMain = 'Shingle', original, edited, onSave, onCancel }) {
  // rings[0] is the outline, the rest are cut-outs and material sections; tags[j] says which ('hole' or the section's material)
  const [rings, setRings] = useState(() => [
    edited ? start.map((p) => [...p]) : corners(picture, start),
    ...startHoles.map((h) => h.map((p) => [...p])),
    ...startSections.map((x) => x.pts.map((p) => [...p])),
    ...startExtras.map((x) => x.pts.map((p) => [...p])),
  ]);
  const [tags, setTags] = useState(() => [null, ...startHoles.map(() => 'hole'), ...startSections.map((x) => x.material), ...startExtras.map((x) => 'x:' + x.material)]);
  const [main, setMain] = useState(MATS.includes(startMain) ? startMain : 'Shingle');
  const [sel, setSel] = useState(null); // { r, i }
  const [placing, setPlacing] = useState(null); // 'hole', 'section' or 'extra' while waiting for the tap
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
    const half = Math.max(8, (placing === 'hole' ? 1.5 : placing === 'extra' ? 3 : 2.5) / picture.pixelM); // 3 m cut-out, 5 m section, 6 m building
    const sq = [[p[0] - half, p[1] - half], [p[0] + half, p[1] - half], [p[0] + half, p[1] + half], [p[0] - half, p[1] + half]];
    setRings((all) => [...all, sq]);
    setTags((all) => [...all, placing === 'hole' ? 'hole' : placing === 'extra' ? 'x:' + main : main === 'Flat' ? 'Shingle' : 'Flat']);
    setSel({ r: rings.length, i: 0 });
    setPlacing(null);
  };

  const dropCorner = (ri, i) => {
    if (!rings[ri] || rings[ri].length <= 3) return;
    setRing(ri, (p) => p.filter((_, j) => j !== i));
    setSel(null);
  };
  const removeCorner = () => sel && dropCorner(sel.r, sel.i);
  const removeRing = () => {
    if (!sel || sel.r === 0) return;
    setRings((all) => all.filter((_, j) => j !== sel.r));
    setTags((all) => all.filter((_, j) => j !== sel.r));
    setSel(null);
  };
  const setMaterial = (m) => sel?.r > 0 && setTags((all) => all.map((t, j) => (j === sel.r ? (isExtra(t) ? 'x:' + m : m) : t)));

  useEffect(() => {
    const key = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && sel && e.target?.tagName !== 'INPUT') {
        e.preventDefault();
        removeCorner();
      }
      if (e.key === 'Escape') (placing ? setPlacing(null) : onCancel());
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
  const holes = rings.filter((_, j) => tags[j] === 'hole');
  const sections = rings.map((pts, j) => ({ pts, material: tags[j] })).filter((x, j) => j && x.material !== 'hole' && !isExtra(x.material));
  const extras = rings.map((pts, j) => ({ pts, tag: tags[j] })).filter((x) => isExtra(x.tag)).map((x) => ({ pts: x.pts, material: matOf(x.tag) }));
  const extraArea = extras.reduce((a, x) => a + ringArea(x.pts), 0);
  const cut = useMemo(() => holes.reduce((a, h) => a + ringArea(h), 0), [rings, tags]); // eslint-disable-line react-hooks/exhaustive-deps
  const area = useMemo(() => Math.max(0, ringArea(outer) - cut), [rings, cut]); // eslint-disable-line react-hooks/exhaustive-deps
  // Area of each material from above: the sections' own, and the main roof gets the rest
  const byMat = useMemo(() => {
    const m = {};
    let used = 0;
    for (const x of sections) {
      const a = ringArea(x.pts);
      m[x.material] = (m[x.material] || 0) + a;
      used += a;
    }
    m[main] = (m[main] || 0) + Math.max(0, area - used);
    for (const x of extras) m[x.material] = (m[x.material] || 0) + ringArea(x.pts);
    return MATS.filter((k) => m[k] > 0).map((k) => [k, m[k]]);
  }, [rings, tags, main, area]); // eslint-disable-line react-hooks/exhaustive-deps
  const selTag = sel ? tags[sel.r] : null;
  const before = useMemo(() => ringArea(original), [original]);
  const sq = picture.pixelM * picture.pixelM * FT2;
  const total = area + extraArea;
  const change = before ? Math.round((total / before - 1) * 100) : 0;
  const path = (pts) => 'M' + pts.map((p) => p.join(' ')).join('L') + 'Z';

  return (
    <div className={'oe' + (placing ? ' is-placing' : '')} role="dialog" aria-label="Adjust the roof outline and mark material sections">
      <div className="oe-stage">
        <div className="oe-frame">
          {src && <img src={src} alt="Your roof from above" draggable="false" />}
          <svg ref={svg} viewBox={`0 0 ${picture.w} ${picture.h}`} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerDown={tap}>
            <path d={rings.filter((x) => x.length > 2).map(path).join(' ')} className="oe-poly" fillRule="evenodd" />
            {rings.map((h, j) => (j && h.length > 2 ? (
              <path
                key={'h' + j}
                d={path(h)}
                className={(tags[j] === 'hole' ? 'oe-hole' : 'oe-sec oe-sec-' + matOf(tags[j]).toLowerCase() + (isExtra(tags[j]) ? ' oe-extra' : '')) + (sel?.r === j ? ' is-sel' : '')}
                onPointerDown={(e) => { if (placing) return; e.stopPropagation(); setSel({ r: j, i: 0 }); }}
              />
            ) : null))}
            {rings.map((h, j) => {
              if (!j || tags[j] === 'hole' || h.length < 3) return null;
              const cx = h.reduce((a, p) => a + p[0], 0) / h.length, cy = h.reduce((a, p) => a + p[1], 0) / h.length;
              return <text key={'l' + j} x={cx} y={cy} dy="0.35em" className="oe-sec-label" style={{ fontSize: r * 1.7 }}>{isExtra(tags[j]) ? 'Building · ' + matOf(tags[j]) : tags[j]}</text>;
            })}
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
                className={'oe-pt' + (ri ? (tags[ri] === 'hole' ? ' oe-pt-hole' : ' oe-pt-sec') : '') + (sel?.r === ri && sel?.i === i ? ' is-sel' : '')}
                tabIndex={0}
                role="button"
                aria-label={(ri ? (tags[ri] === 'hole' ? 'Cut-out' : isExtra(tags[ri]) ? 'Other building (' + matOf(tags[ri]) + ')' : tags[ri] + ' section') + ', corner ' : 'Corner ') + (i + 1) + '. Arrow keys move it.'}
                onPointerDown={down(ri, i, false)}
                onFocus={() => setSel({ r: ri, i })}
                onKeyDown={nudge(ri, i)}
                onDoubleClick={() => dropCorner(ri, i)}
              />
            )))}
            {sel && rings[sel.r]?.length > 3 && rings[sel.r][sel.i] && (
              <g
                className="oe-minus"
                role="button"
                aria-label="Remove this corner"
                onPointerDown={(e) => { e.stopPropagation(); e.preventDefault(); dropCorner(sel.r, sel.i); }}
              >
                <circle cx={rings[sel.r][sel.i][0] + r * 1.9} cy={rings[sel.r][sel.i][1] - r * 1.9} r={r * 0.85} />
                <text x={rings[sel.r][sel.i][0] + r * 1.9} y={rings[sel.r][sel.i][1] - r * 1.9} dy="0.35em" style={{ fontSize: r * 1.5 }}>−</text>
              </g>
            )}
          </svg>
        </div>
      </div>
      <div className="oe-bar">
        <div className="oe-mats">
          <span>Main roof</span>
          {MATS.map((m) => (
            <button key={m} type="button" className={'oe-chip' + (main === m ? ' is-on' : '')} aria-pressed={main === m} onClick={() => setMain(m)}>{m}</button>
          ))}
          {selTag && selTag !== 'hole' && (
            <>
              <span className="oe-mats-sep">{isExtra(selTag) ? 'Selected building' : 'Selected section'}</span>
              {MATS.map((m) => (
                <button key={m} type="button" className={'oe-chip oe-chip-sec' + (matOf(selTag) === m ? ' is-on' : '')} aria-pressed={matOf(selTag) === m} onClick={() => setMaterial(m)}>{m}</button>
              ))}
            </>
          )}
        </div>
        <p className="oe-help">
          {placing === 'hole'
            ? 'Tap inside the outline where the open area is (a courtyard, a light well, an open patio). Esc cancels.'
            : placing === 'section'
              ? 'Tap where the part of another material is (a flat roof section on a shingle roof, say), then drag its corners to fit. Esc cancels.'
              : placing === 'extra'
                ? 'Tap on a roof we missed (a detached garage, an ADU), then drag its corners to fit and pick its material. Esc cancels.'
              : <>Drag a corner to move it. Drag a <b>+</b> to add a corner. Tap a corner, then its <b>−</b> (or double-click it) to remove it.</>}
          <span className="oe-num">
            Roof {Math.round(total * sq).toLocaleString('en-US')} sq ft from above
            {cut ? ` (outline ${Math.round(ringArea(outer) * sq).toLocaleString('en-US')} minus ${Math.round(cut * sq).toLocaleString('en-US')} cut out)` : ''}
            {extraArea ? ` (${extras.length === 1 ? 'other building' : extras.length + ' other buildings'} ${Math.round(extraArea * sq).toLocaleString('en-US')} included)` : ''}
            {change ? ` · ${change > 0 ? '+' : ''}${change}%` : ''}
            {byMat.length > 1 && <> · {byMat.map(([m, a]) => m + ' ' + Math.round(a * sq).toLocaleString('en-US')).join(' + ')}</>}
          </span>
        </p>
        <div className="oe-btns">
          <button type="button" className={'oe-btn oe-sec-add' + (placing === 'section' ? ' is-on' : '')} aria-pressed={placing === 'section'} onClick={() => setPlacing((v) => (v === 'section' ? null : 'section'))}>
            {placing === 'section' ? 'Cancel section' : 'Add a section'}
          </button>
          <button type="button" className={'oe-btn oe-extra-add' + (placing === 'extra' ? ' is-on' : '')} aria-pressed={placing === 'extra'} onClick={() => setPlacing((v) => (v === 'extra' ? null : 'extra'))}>
            {placing === 'extra' ? 'Cancel building' : 'Add a building'}
          </button>
          <button type="button" className={'oe-btn oe-cut' + (placing === 'hole' ? ' is-on' : '')} aria-pressed={placing === 'hole'} onClick={() => setPlacing((v) => (v === 'hole' ? null : 'hole'))}>
            {placing === 'hole' ? 'Cancel cut-out' : 'Add a cut-out'}
          </button>
          {sel?.r > 0 && <button type="button" className="oe-btn" onClick={removeRing}>{selTag === 'hole' ? 'Remove cut-out' : isExtra(selTag) ? 'Remove building' : 'Remove section'}</button>}
          <button type="button" className="oe-btn" onClick={removeCorner} disabled={!sel || rings[sel.r]?.length <= 3}>Remove corner</button>
          <button type="button" className="oe-btn" onClick={() => { setRings([corners(picture, original)]); setTags([null]); setSel(null); setPlacing(null); }}>Reset</button>
          <button type="button" className="oe-btn" onClick={onCancel}>Cancel</button>
          <button type="button" className="oe-btn oe-save" onClick={() => onSave(outer, holes.filter((h) => h.length > 2), sections.filter((x) => x.pts.length > 2), main, extras.filter((x) => x.pts.length > 2))} disabled={outer.length < 3 || area < 10}>Save</button>
        </div>
      </div>
    </div>
  );
}
