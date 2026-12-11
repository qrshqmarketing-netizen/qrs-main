'use client';

// Instant Quote, step 2: fix the traced roof outline by hand on Google's top-down picture of the roof. Drag a corner to move it,
// drag a small gold "+" between two corners to add one, select a corner and press Remove (or Delete) to take it away. Save sends the
// points back in picture pixels; InstantQuote.jsx turns them into map points. The roof size stays Google's measurement (lib/roofShape.js sizeFor): the outline places
// the edges, materials and solar areas, and only roof added with "Add roof we missed" adds to the size.
// "Add a cut-out" then a tap inside the outline drops a square hole (a courtyard, a light well, an open patio) that is taken off the
// area; its corners move, add and go like the outline's, and "Remove cut-out" deletes the selected one.
// Material sections (owner, December 8 2026): "Main roof" sets what most of the roof is (Shingle, Tile or Flat); "Add a section" then a
// tap drops a square for a part of another material (a torch-down flat section on a shingle roof) whose material is picked below.
// Its area is taken from the main roof's, and the estimate prices each material on its own share.
// Roof we missed (owner, December 8 2026; renamed from "Add a building" December 11): a tap drops a square for roof the tracing missed (a wing under trees, a detached
// garage, an ADU) anywhere on the picture; its material is picked like a section's and its area is added to the roof.
// Edges and solar panels (owner, December 8 2026, after a Roofr report): each edge of the outline is drawn in the color of its type
// (eave, rake, flat roof edge, parapet wall, wall flashing), read from Google's height model (lib/roofEdges.js); tap an edge to set its
// type by hand, and a parapet's height. "Add solar panels" then a tap drops an area for a solar array (the arrays Google's picture shows
// are marked to start with); its corners move like a section's, and the bar shows its area and a rough panel count.
// Measure and layers (owner, December 8 2026, "like Nearmap"): a Measure mode with four tools read from Google's height model
// (lib/roofMeasure.js): Distance (from above and along the slope), Area (from above and along the roof), Height above the ground and Pitch;
// measurements are kept with the edits. Layers switch the drawings on and off: edges, sections, solar, roof items, trees over the roof
// (lib/roofImagery.js), Google's roof sections with their pitch, possible low spots on flat parts and the measurements.
// inline: shown in a page (the team workspace) instead of over the map: no dialog role, no Cancel, `saveLabel` on the save button.

import { useEffect, useMemo, useRef, useState } from 'react';
import { paintPicture, ringArea, simplify } from '@/lib/roofImagery';
import { EDGE_TYPES, EDGE_COLOR, applyEdgeEdits, classifyEdges, solarSummary } from '@/lib/roofEdges';
import { TOOLS, measure, measureShort, measureText } from '@/lib/roofMeasure';

const FT2 = 10.7639;

// The traced outline follows the mask pixel by pixel; for hand editing it is cut down to its real corners (about 1 m tolerance)
const corners = (pic, pts) => simplify(pts, 1 / pic.pixelM).map((p) => [...p]);
const MATS = ['Shingle', 'Tile', 'Flat'];
// A ring's tag: 'hole' (cut-out), 'solar' (a solar panel area), a material (section inside the outline) or 'x:<material>' (another building)
const isExtra = (t) => typeof t === 'string' && t.startsWith('x:');
const EDGE_PICK = EDGE_TYPES.filter(([k]) => k !== 'unknown');
const matOf = (t) => (isExtra(t) ? t.slice(2) : t);
const LAYERS = [
  ['edges', 'Edges'],
  ['sections', 'Sections & buildings'],
  ['solar', 'Solar'],
  ['items', 'Roof items'],
  ['trees', 'Trees'],
  ['facets', 'Google sections & pitch'],
  ['low', 'Low spots'],
  ['measures', 'Measurements'],
];
const LAYER_ON = { edges: true, sections: true, solar: true, items: true, trees: true, facets: false, low: true, measures: true };
const newId = () => Math.random().toString(36).slice(2, 9);

export default function OutlineEditor({ picture, start, startHoles = [], startSections = [], startExtras = [], startMain = 'Shingle', startSolar = null, startEdges = [], startMeasures = [], facets = null, report = null, edgeCtx = null, rise = 0, original, edited, onSave, onCancel, inline = false, saveLabel = 'Save', startMode = 'edit', autoApply = false }) {
  // Solar areas to start with: the ones saved before, or on a first edit the arrays found on the picture
  const solar0 = startSolar || (edited ? [] : picture.panelRings || []);
  // rings[0] is the outline, the rest are cut-outs and material sections; tags[j] says which ('hole' or the section's material)
  const [rings, setRings] = useState(() => [
    edited ? start.map((p) => [...p]) : corners(picture, start),
    ...startHoles.map((h) => h.map((p) => [...p])),
    ...startSections.map((x) => x.pts.map((p) => [...p])),
    ...startExtras.map((x) => x.pts.map((p) => [...p])),
    ...solar0.map((pts) => pts.map((p) => [...p])),
  ]);
  const [tags, setTags] = useState(() => [null, ...startHoles.map(() => 'hole'), ...startSections.map((x) => x.material), ...startExtras.map((x) => 'x:' + x.material), ...solar0.map(() => 'solar')]);
  // Edge types set by hand for the outline's edges (same order as its corners: edge i runs from corner i to corner i + 1): { type, h }
  const [edgeEdits, setEdgeEdits] = useState(() => (edited ? startEdges.map((e) => (e ? { ...e } : null)) : []));
  const [selEdge, setSelEdge] = useState(null);
  const [main, setMain] = useState(MATS.includes(startMain) ? startMain : 'Shingle');
  const [sel, setSel] = useState(null); // { r, i }
  const [placing, setPlacing] = useState(null); // 'hole', 'section' or 'extra' while waiting for the tap
  const [k, setK] = useState(1); // picture pixels per screen pixel, so the handles keep one size on screen
  // Measure mode: the tool, the points tapped so far and the measurements kept; layers shown
  const [mode, setMode] = useState(edgeCtx ? startMode : 'edit');
  const [tool, setTool] = useState('line');
  const [draft, setDraft] = useState([]);
  const [measures, setMeasures] = useState(() => (startMeasures || []).map((m) => ({ id: m.id || newId(), tool: m.tool, pts: m.pts.map((p) => [...p]) })));
  const [selMeasure, setSelMeasure] = useState(null);
  const [layers, setLayers] = useState(LAYER_ON);
  const [treeSrc, setTreeSrc] = useState(null);
  const [src, setSrc] = useState(null);
  const svg = useRef(null);
  const drag = useRef(null);

  useEffect(() => {
    setSrc(paintPicture(picture, null).toDataURL('image/jpeg', 0.9));
    // Trees over or against the roof as a green see-through layer
    if (picture.trees) {
      const c = document.createElement('canvas');
      c.width = picture.w;
      c.height = picture.h;
      const img = c.getContext('2d').createImageData(picture.w, picture.h);
      for (let i = 0; i < picture.trees.length; i++) if (picture.trees[i]) img.data.set([46, 204, 113, 150], i * 4);
      c.getContext('2d').putImageData(img, 0, 0);
      setTreeSrc(c.toDataURL('image/png'));
    } else setTreeSrc(null);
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
      // The edge that was split keeps its type on both halves
      if (ri === 0) setEdgeEdits((ed) => { const n = [...ed]; while (n.length < ring.length) n.push(null); n.splice(idx, 0, n[i] ? { ...n[i] } : null); return n; });
    }
    setSelEdge(null);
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
  const [dropped, setDropped] = useState(0); // counts finished drags, so autoApply passes the change on once the corner is let go
  const up = () => {
    if (!drag.current) return;
    drag.current = null;
    setDropped((n) => n + 1);
  };

  // Measure mode: a tap adds a point; Distance and Pitch finish at two points, Height at one, Area when it closes on its first corner (or Finish)
  const commit = (pts) => {
    const m = { id: newId(), tool, pts };
    setMeasures((all) => [...all, m]);
    setSelMeasure(m.id);
    setDraft([]);
  };
  const measureTap = (e) => {
    const p = toPic(e);
    if (!p) return;
    if (tool === 'height') return commit([p]);
    if (tool === 'line' || tool === 'pitch') return draft.length ? commit([draft[0], p]) : setDraft([p]);
    if (draft.length >= 3 && Math.hypot(p[0] - draft[0][0], p[1] - draft[0][1]) < r * 2) return commit(draft);
    setDraft((d) => [...d, p]);
  };

  // A tap on the picture: drops a cut-out while placing one, else clears the selection
  const tap = (e) => {
    if (mode === 'measure') return measureTap(e);
    if (!placing) { setSelEdge(null); return setSel(null); }
    const p = toPic(e);
    if (!p) return;
    const half = Math.max(8, (placing === 'hole' ? 1.5 : placing === 'extra' ? 3 : 2.5) / picture.pixelM); // 3 m cut-out, 5 m section, 6 m building
    // A solar area starts as about 4 x 2 m: two rows of two panels
    const [hx, hy] = placing === 'solar' ? [Math.max(8, 2 / picture.pixelM), Math.max(5, 1 / picture.pixelM)] : [half, half];
    const sq = [[p[0] - hx, p[1] - hy], [p[0] + hx, p[1] - hy], [p[0] + hx, p[1] + hy], [p[0] - hx, p[1] + hy]];
    setRings((all) => [...all, sq]);
    setTags((all) => [...all, placing === 'hole' ? 'hole' : placing === 'solar' ? 'solar' : placing === 'extra' ? 'x:' + main : main === 'Flat' ? 'Shingle' : 'Flat']);
    setSel({ r: rings.length, i: 0 });
    setPlacing(null);
  };

  const dropCorner = (ri, i) => {
    if (!rings[ri] || rings[ri].length <= 3) return;
    setRing(ri, (p) => p.filter((_, j) => j !== i));
    // The two edges at the removed corner become one, with the type of the one before it (or after, if only that one was set)
    if (ri === 0) setEdgeEdits((ed) => {
      const n = rings[0].length, list = Array.from({ length: n }, (_, j) => ed[j] || null);
      const prev = (i - 1 + n) % n;
      list[prev] = list[prev] || list[i];
      return list.filter((_, j) => j !== i);
    });
    setSelEdge(null);
    setSel(null);
  };
  const removeCorner = () => sel && dropCorner(sel.r, sel.i);
  const removeRing = () => {
    if (!sel || sel.r === 0) return;
    setRings((all) => all.filter((_, j) => j !== sel.r));
    setTags((all) => all.filter((_, j) => j !== sel.r));
    setSel(null);
  };
  const setMaterial = (m) => sel?.r > 0 && tags[sel.r] !== 'solar' && setTags((all) => all.map((t, j) => (j === sel.r ? (isExtra(t) ? 'x:' + m : m) : t)));

  useEffect(() => {
    const key = (e) => {
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return;
      if ((e.key === 'Delete' || e.key === 'Backspace') && mode === 'measure' && selMeasure) {
        e.preventDefault();
        setMeasures((all) => all.filter((m) => m.id !== selMeasure));
        setSelMeasure(null);
        return;
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && sel) {
        e.preventDefault();
        removeCorner();
      }
      if (e.key === 'Enter' && mode === 'measure' && tool === 'area' && draft.length >= 3) commit(draft);
      if (e.key === 'Escape') (draft.length ? setDraft([]) : placing ? setPlacing(null) : !inline && onCancel());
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
  const solarRings = rings.filter((_, j) => tags[j] === 'solar');
  const sections = rings.map((pts, j) => ({ pts, material: tags[j] })).filter((x, j) => j && x.material !== 'hole' && x.material !== 'solar' && !isExtra(x.material));
  // The outline's edges, read from the height model as the outline changes, with any types set by hand
  const edgeLines = useMemo(() => {
    if (!edgeCtx || outer.length < 3) return null;
    const { x: cx, y: cy } = edgeCtx.crop;
    const auto = classifyEdges(edgeCtx, [{ pts: outer.map(([x, y]) => [x + cx, y + cy]) }]);
    return applyEdgeEdits(auto, edgeEdits, rise).map((l) => ({ ...l, a: [l.a[0] - cx, l.a[1] - cy], b: [l.b[0] - cx, l.b[1] - cy] }));
  }, [edgeCtx, outer, edgeEdits, rise]);
  const solarInfo = useMemo(() => solarSummary(solarRings, picture.pixelM, rise), [rings, tags, rise]); // eslint-disable-line react-hooks/exhaustive-deps
  const setEdgeType = (i, type, h) =>
    setEdgeEdits((ed) => {
      const n = Array.from({ length: outer.length }, (_, j) => ed[j] || null);
      n[i] = { type, h: type === 'parapet' ? (h ?? n[i]?.h ?? null) : null };
      return n;
    });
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
  const sq = picture.pixelM * picture.pixelM * FT2;
  const total = area + extraArea;
  const path = (pts) => 'M' + pts.map((p) => p.join(' ')).join('L') + 'Z';
  // The measurements' results (and the one being drawn), recomputed as points move
  const results = useMemo(() => (edgeCtx ? measures.map((m) => ({ ...m, result: measure(edgeCtx, picture, m) })) : []), [measures, edgeCtx, picture]);
  const draftResult = useMemo(() => {
    if (!edgeCtx || !draft.length) return null;
    if (tool === 'area' && draft.length >= 3) return measure(edgeCtx, picture, { tool, pts: draft });
    return null;
  }, [draft, tool, edgeCtx, picture]);
  const L = (key) => layers[key];
  const center = (pts) => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
  const measuring = mode === 'measure';

  // The edits as onSave sends them
  const result = () => [outer, holes.filter((h) => h.length > 2), sections.filter((x) => x.pts.length > 2), main, extras.filter((x) => x.pts.length > 2), { solar: solarRings.filter((x) => x.length > 2), edges: Array.from({ length: outer.length }, (_, j) => edgeEdits[j] || null), measures: measures.map((m) => ({ id: m.id, tool: m.tool, pts: m.pts })) }];
  // autoApply (the team workspace): every change is passed on a moment after it is made, so the numbers beside the editor follow along
  const first = useRef(true);
  useEffect(() => {
    if (!autoApply) return undefined;
    if (first.current) { first.current = false; return undefined; }
    if (outer.length < 3 || area < 10 || drag.current) return undefined;
    const t = setTimeout(() => onSave(...result()), 350);
    return () => clearTimeout(t);
  }, [rings, tags, main, edgeEdits, measures, autoApply, dropped]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={'oe' + (placing ? ' is-placing' : '') + (measuring ? ' is-measure' : '') + (inline ? ' oe-inline' : '')} role={inline ? undefined : 'dialog'} aria-label="Adjust the roof outline, mark sections and measure">
      <div className="oe-stage">
        <div className="oe-frame">
          {src && <img src={src} alt="Your roof from above" draggable="false" />}
          <svg ref={svg} viewBox={`0 0 ${picture.w} ${picture.h}`} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerDown={tap}>
            {L('trees') && treeSrc && <image href={treeSrc} x="0" y="0" width={picture.w} height={picture.h} className="oe-trees" />}
            {L('facets') && facets?.map((f, i) => {
              const [fx, fy] = center(f.pts);
              return (
                <g key={'f' + i} className="oe-facet">
                  <path d={path(f.pts)} style={{ strokeWidth: r * 0.3 }} />
                  <text x={fx} y={fy} dy="0.35em" style={{ fontSize: r * 1.6 }}>{f.rise < 1 ? 'Flat' : f.rise + '/12'}</text>
                </g>
              );
            })}
            <g className="oe-editlayer">
            <path d={rings.filter((x, j) => x.length > 2 && (!j || tags[j] === 'hole')).map(path).join(' ')} className="oe-poly" fillRule="evenodd" />
            {rings.map((h, j) => (j && h.length > 2 && tags[j] !== 'hole' && (tags[j] === 'solar' ? L('solar') : L('sections')) ? (
              <path
                key={'h' + j}
                d={path(h)}
                className={(tags[j] === 'hole' ? 'oe-hole' : tags[j] === 'solar' ? 'oe-sec oe-solar' : 'oe-sec oe-sec-' + matOf(tags[j]).toLowerCase() + (isExtra(tags[j]) ? ' oe-extra' : '')) + (sel?.r === j ? ' is-sel' : '')}
                onPointerDown={(e) => { if (placing) return; e.stopPropagation(); setSel({ r: j, i: 0 }); }}
              />
            ) : null))}
            {L('edges') && edgeLines?.map((l, i) => (
              <g key={'e' + i} className={'oe-edge' + (selEdge === i ? ' is-sel' : '')} onPointerDown={(e) => { if (placing) return; e.stopPropagation(); setSel(null); setSelEdge(i); }}>
                <line x1={l.a[0]} y1={l.a[1]} x2={l.b[0]} y2={l.b[1]} className="oe-edge-hit" style={{ strokeWidth: r * 2.4 }} />
                <line x1={l.a[0]} y1={l.a[1]} x2={l.b[0]} y2={l.b[1]} style={{ stroke: EDGE_COLOR[l.type], strokeWidth: r * (selEdge === i ? 0.85 : 0.55) }} />
              </g>
            ))}
            {rings.map((h, j) => {
              if (!j || tags[j] === 'hole' || h.length < 3 || !(tags[j] === 'solar' ? L('solar') : L('sections'))) return null;
              const cx = h.reduce((a, p) => a + p[0], 0) / h.length, cy = h.reduce((a, p) => a + p[1], 0) / h.length;
              const solarIdx = tags[j] === 'solar' ? rings.slice(0, j).filter((_, q) => tags[q] === 'solar').length : -1;
              const label = tags[j] === 'solar' ? 'Solar · about ' + (solarInfo?.areas[solarIdx]?.panels ?? 0) + ' panels' : isExtra(tags[j]) ? 'Building · ' + matOf(tags[j]) : tags[j];
              return <text key={'l' + j} x={cx} y={cy} dy="0.35em" className="oe-sec-label" style={{ fontSize: r * 1.7 }}>{label}</text>;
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
                className={'oe-pt' + (ri ? (tags[ri] === 'hole' ? ' oe-pt-hole' : tags[ri] === 'solar' ? ' oe-pt-solar' : ' oe-pt-sec') : '') + (sel?.r === ri && sel?.i === i ? ' is-sel' : '')}
                tabIndex={0}
                role="button"
                aria-label={(ri ? (tags[ri] === 'hole' ? 'Cut-out' : tags[ri] === 'solar' ? 'Solar panel area' : isExtra(tags[ri]) ? 'Added roof (' + matOf(tags[ri]) + ')' : tags[ri] + ' section') + ', corner ' : 'Corner ') + (i + 1) + '. Arrow keys move it.'}
                onPointerDown={down(ri, i, false)}
                onFocus={() => setSel({ r: ri, i })}
                onKeyDown={nudge(ri, i)}
                onDoubleClick={() => dropCorner(ri, i)}
              />
            )))}
            {!measuring && sel && rings[sel.r]?.length > 3 && rings[sel.r][sel.i] && (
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
            </g>
            {L('items') && report?.items?.map((it, i) => (
              <g key={'it' + i} className={'oe-item' + (it.kind === 'large' ? ' is-large' : '')}>
                <circle cx={it.x} cy={it.y} r={r * (it.kind === 'large' ? 1.25 : 0.95)} />
                <text x={it.x} y={it.y} dy="0.35em" style={{ fontSize: r * 1.15 }}>{i + 1}</text>
              </g>
            ))}
            {L('low') && report?.lowSpots?.map((s2, i) => (
              <g key={'lo' + i} className="oe-low">
                <circle cx={s2.x} cy={s2.y} r={Math.max(r, Math.sqrt(s2.sqft / 10.7639 / Math.PI) / picture.pixelM)} style={{ strokeWidth: r * 0.3 }} />
                <text x={s2.x} y={s2.y} dy="0.35em" style={{ fontSize: r * 1.3 }}>~{s2.depthIn}″</text>
              </g>
            ))}
            {L('measures') && results.map((m) => {
              const on = selMeasure === m.id;
              const lab = measureShort(m);
              const [lx, ly] = m.tool === 'area' ? center(m.pts) : m.pts.length > 1 ? [(m.pts[0][0] + m.pts[1][0]) / 2, (m.pts[0][1] + m.pts[1][1]) / 2] : m.pts[0];
              return (
                <g key={m.id} className={'oe-ms oe-ms-' + m.tool + (on ? ' is-sel' : '')} onPointerDown={(e) => { if (!measuring || draft.length) return; e.stopPropagation(); setSelMeasure(m.id); }}>
                  {m.tool === 'area' ? <path d={path(m.pts)} style={{ strokeWidth: r * 0.35 }} /> : m.pts.length > 1 ? <line x1={m.pts[0][0]} y1={m.pts[0][1]} x2={m.pts[1][0]} y2={m.pts[1][1]} style={{ strokeWidth: r * 0.4 }} /> : null}
                  {m.pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={r * 0.55} />)}
                  <text x={lx} y={ly} dy={m.tool === 'height' ? '-1.1em' : '-0.5em'} style={{ fontSize: r * 1.6, strokeWidth: r * 0.45 }}>{lab}</text>
                </g>
              );
            })}
            {measuring && draft.length > 0 && (
              <g className="oe-ms oe-ms-draft">
                {tool === 'area' && draft.length > 1 && <path d={'M' + draft.map((p) => p.join(' ')).join('L')} style={{ strokeWidth: r * 0.35, fill: 'none' }} />}
                {draft.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={r * (i === 0 && tool === 'area' && draft.length >= 3 ? 1 : 0.55)} />)}
              </g>
            )}
          </svg>
        </div>
      </div>
      <div className="oe-bar">
        <div className="oe-modes" role="group" aria-label="Edit or measure">
          <button type="button" className={'oe-chip' + (!measuring ? ' is-on' : '')} aria-pressed={!measuring} onClick={() => { setMode('edit'); setDraft([]); }}>Edit outline</button>
          <button type="button" className={'oe-chip' + (measuring ? ' is-on' : '')} aria-pressed={measuring} disabled={!edgeCtx} title={edgeCtx ? undefined : 'Measuring needs Google’s height data, which isn’t available for this roof'} onClick={() => { setMode('measure'); setSel(null); setSelEdge(null); setPlacing(null); }}>Measure</button>
          <details className="oe-layers">
            <summary>Layers</summary>
            <div>
              {LAYERS.filter(([key]) => (key === 'trees' ? picture.trees : key === 'facets' ? facets?.length : key === 'low' ? report?.lowSpots?.length : key === 'items' ? report?.items?.length : true)).map(([key, label]) => (
                <label key={key}>
                  <input type="checkbox" checked={Boolean(layers[key])} onChange={() => setLayers((l) => ({ ...l, [key]: !l[key] }))} /> {label}
                </label>
              ))}
            </div>
          </details>
        </div>
        {measuring && (
          <div className="oe-measure">
            <div className="oe-mats" role="group" aria-label="Measuring tool">
              {TOOLS.map(([key, label]) => (
                <button key={key} type="button" className={'oe-chip' + (tool === key ? ' is-on' : '')} aria-pressed={tool === key} onClick={() => { setTool(key); setDraft([]); }}>{label}</button>
              ))}
              {tool === 'area' && draft.length >= 3 && <button type="button" className="oe-chip oe-chip-sec is-on" onClick={() => commit(draft)}>Finish area</button>}
              {draft.length > 0 && <button type="button" className="oe-chip" onClick={() => setDraft([])}>Cancel</button>}
            </div>
            <p className="oe-help">
              {TOOLS.find(([key]) => key === tool)[2]}.
              {draftResult ? <span className="oe-num"> So far: {measureText({ tool }, draftResult)}</span> : null}
            </p>
            {results.length > 0 && (
              <ol className="oe-mlist">
                {results.map((m) => (
                  <li key={m.id} className={selMeasure === m.id ? 'is-sel' : ''}>
                    <button type="button" onClick={() => setSelMeasure(m.id)}>
                      <b>{TOOLS.find(([key]) => key === m.tool)[1]}</b> {measureText(m)}
                    </button>
                    <button type="button" className="oe-mdel" aria-label="Delete this measurement" onClick={() => setMeasures((all) => all.filter((x) => x.id !== m.id))}>×</button>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}
        {!measuring && <>
        <div className="oe-mats">
          <span>Main roof</span>
          {MATS.map((m) => (
            <button key={m} type="button" className={'oe-chip' + (main === m ? ' is-on' : '')} aria-pressed={main === m} onClick={() => setMain(m)}>{m}</button>
          ))}
          {selTag && selTag !== 'hole' && selTag !== 'solar' && (
            <>
              <span className="oe-mats-sep">{isExtra(selTag) ? 'Selected added roof' : 'Selected section'}</span>
              {MATS.map((m) => (
                <button key={m} type="button" className={'oe-chip oe-chip-sec' + (matOf(selTag) === m ? ' is-on' : '')} aria-pressed={matOf(selTag) === m} onClick={() => setMaterial(m)}>{m}</button>
              ))}
            </>
          )}
        </div>
        {selEdge != null && edgeLines?.[selEdge] && (
          <div className="oe-mats oe-edges" role="group" aria-label="Type of the selected edge">
            <span>Edge · {Math.round(edgeLines[selEdge].ft)} ft</span>
            {EDGE_PICK.map(([k, label]) => (
              <button key={k} type="button" className={'oe-chip oe-chip-edge' + (edgeLines[selEdge].type === k ? ' is-on' : '')} aria-pressed={edgeLines[selEdge].type === k} onClick={() => setEdgeType(selEdge, k)}>
                <i aria-hidden="true" style={{ background: EDGE_COLOR[k] }} />{label.replace(/s$/, '').replace('Wall flashing', 'Wall')}
              </button>
            ))}
            {edgeLines[selEdge].type === 'parapet' && (
              <label className="oe-h">
                Height
                <input
                  type="number"
                  min="0"
                  max="20"
                  step="0.5"
                  inputMode="decimal"
                  placeholder={edgeLines[selEdge].rimFt ? edgeLines[selEdge].rimFt.toFixed(1) : 'ft'}
                  value={edgeEdits[selEdge]?.h ?? ''}
                  onChange={(e) => setEdgeType(selEdge, 'parapet', e.target.value === '' ? null : Math.max(0, Math.min(20, Number(e.target.value))))}
                />
                ft
              </label>
            )}
          </div>
        )}
        <p className="oe-help">
          {placing === 'hole'
            ? 'Tap inside the outline where the open area is (a courtyard, a light well, an open patio). Esc cancels.'
            : placing === 'section'
              ? 'Tap where the part of another material is (a flat roof section on a shingle roof, say), then drag its corners to fit. Esc cancels.'
              : placing === 'extra'
                ? 'Tap on roof the gold outline missed (a wing hidden by trees, a detached garage, an ADU), then drag its corners to fit and pick its material. Only the part outside the outline is added. Esc cancels.'
                : placing === 'solar'
                  ? 'Tap where a solar array is, then drag its corners to fit around the panels. Esc cancels.'
              : <>Drag a corner to move it. Drag a <b>+</b> to add a corner. Tap a corner, then its <b>−</b> (or double-click it) to remove it.{edgeLines ? <> Tap an edge to set its type (and a parapet&rsquo;s height).</> : null}</>}
          <span className="oe-num">
            Outline {Math.round(total * sq).toLocaleString('en-US')} sq ft from above
            {cut ? ` (minus ${Math.round(cut * sq).toLocaleString('en-US')} cut out)` : ''}
            {extraArea ? ` · ${extras.length === 1 ? 'roof added' : extras.length + ' roofs added'} (only the part outside the gold outline counts)` : ''}
            {' · moving the outline doesn’t change the roof size'}
            {byMat.length > 1 && <> · {byMat.map(([m, a]) => m + ' ' + Math.round(a * sq).toLocaleString('en-US')).join(' + ')}</>}
            {solarInfo ? ` · Solar ${Math.round(solarInfo.sqft).toLocaleString('en-US')} sq ft, about ${solarInfo.panels} panels` : ''}
          </span>
        </p>
        </>}
        <div className="oe-btns">
          {!measuring && <>
          <button type="button" className={'oe-btn oe-sec-add' + (placing === 'section' ? ' is-on' : '')} aria-pressed={placing === 'section'} onClick={() => setPlacing((v) => (v === 'section' ? null : 'section'))}>
            {placing === 'section' ? 'Cancel section' : 'Add a section'}
          </button>
          <button type="button" className={'oe-btn oe-extra-add' + (placing === 'extra' ? ' is-on' : '')} aria-pressed={placing === 'extra'} onClick={() => setPlacing((v) => (v === 'extra' ? null : 'extra'))}>
            {placing === 'extra' ? 'Cancel adding roof' : 'Add roof we missed'}
          </button>
          <button type="button" className={'oe-btn oe-solar-add' + (placing === 'solar' ? ' is-on' : '')} aria-pressed={placing === 'solar'} onClick={() => setPlacing((v) => (v === 'solar' ? null : 'solar'))}>
            {placing === 'solar' ? 'Cancel solar' : 'Add solar panels'}
          </button>
          <button type="button" className={'oe-btn oe-cut' + (placing === 'hole' ? ' is-on' : '')} aria-pressed={placing === 'hole'} onClick={() => setPlacing((v) => (v === 'hole' ? null : 'hole'))}>
            {placing === 'hole' ? 'Cancel cut-out' : 'Add a cut-out'}
          </button>
          {sel?.r > 0 && <button type="button" className="oe-btn" onClick={removeRing}>{selTag === 'hole' ? 'Remove cut-out' : selTag === 'solar' ? 'Remove solar area' : isExtra(selTag) ? 'Remove added roof' : 'Remove section'}</button>}
          <button type="button" className="oe-btn" onClick={removeCorner} disabled={!sel || rings[sel.r]?.length <= 3}>Remove corner</button>
          <button type="button" className="oe-btn" onClick={() => { const sol = picture.panelRings || []; setRings([corners(picture, original), ...sol.map((pts) => pts.map((p) => [...p]))]); setTags([null, ...sol.map(() => 'solar')]); setEdgeEdits([]); setSel(null); setSelEdge(null); setPlacing(null); }}>Reset</button>
          </>}
          {measuring && results.length > 0 && <button type="button" className="oe-btn" onClick={() => { setMeasures([]); setSelMeasure(null); }}>Clear measurements</button>}
          {!inline && <button type="button" className="oe-btn" onClick={onCancel}>Cancel</button>}
          {!autoApply && <button type="button" className="oe-btn oe-save" onClick={() => onSave(...result())} disabled={outer.length < 3 || area < 10}>{saveLabel}</button>}
        </div>
      </div>
    </div>
  );
}
