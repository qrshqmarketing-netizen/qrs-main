'use client';

// Instant Quote, step 4: the roof report (measurements, roof sections and what's on the roof, read from Google's imagery by
// lib/roofImagery.js) on a top-down picture of the roof, and, when Shingle is being compared, a shingle color picker that repaints the
// roof in that picture. Everything here is an estimate from imagery and says so; nothing is sent anywhere.

import { useEffect, useMemo, useState } from 'react';
import { ROOF_COLORS } from '@/data/roofColors';
import { paintPicture } from '@/lib/roofImagery';
import { EDGE_TYPES, EDGE_COLOR, ftIn } from '@/lib/roofEdges';
import { measureShort, measureText, TOOLS } from '@/lib/roofMeasure';
import { likelyMaterial } from '@/lib/roofShape';

const fmt = (n) => Math.round(n).toLocaleString('en-US');

export default function RoofReport({ roof, imagery, showColors, areaSqft, adjusted, mix = null }) {
  const pic = imagery?.picture || null;
  const rep = imagery?.report || null;
  const [color, setColor] = useState(null); // a ROOF_COLORS entry, or null for the roof as it is
  const [src, setSrc] = useState(null);

  useEffect(() => {
    if (!showColors) setColor(null);
  }, [showColors]);

  useEffect(() => {
    if (!pic) return setSrc(null);
    const canvas = paintPicture(pic, showColors && color ? color.hex : null);
    setSrc(canvas.toDataURL('image/jpeg', 0.9));
  }, [pic, color, showColors]);

  // The outline with any cut-outs drawn by hand, as one even-odd path
  const outline = useMemo(() => {
    if (!pic) return '';
    const ring = (pts) => 'M' + pts.map(([x, y]) => x + ' ' + y).join('L') + 'Z';
    return [pic.outline, ...(pic.holes || [])].filter((r) => r.length > 2).map(ring).join(' ');
  }, [pic]);
  if (!roof && !showColors) return null;

  const facets = roof?.facets || [];
  const wallSqft = Math.round(rep?.parapet?.wallSqft || 0);
  const rows = roof
    ? [
        [adjusted ? 'Roof area (measured + added roof)' : 'Roof area (measured)', fmt(areaSqft || roof.sqft) + ' sq ft'],
        ...(mix || []).map((x) => [x.material + (x.auto ? ' (found)' : ' (as marked)'), fmt(x.sqft) + ' sq ft']),
        wallSqft > 0 && ['Parapet walls (inside face and top)', fmt(wallSqft) + ' sq ft'],
        [wallSqft > 0 ? 'Roofing squares, parapet walls included' : 'Roofing squares', (((areaSqft || roof.sqft) + wallSqft) / 100).toFixed(1)],
        ['With 10% for waste', (((areaSqft || roof.sqft) + wallSqft) * 1.1 / 100).toFixed(1) + ' squares'],
        rep && ['Roof footprint, seen from above', fmt(rep.footprintSqft) + ' sq ft'],
        rep && ['Roof edge, around the outline', fmt(rep.edgeFt) + ' ft'],
        ['Main pitch', roof.rise + '/12'],
        ['Roof sections', String(facets.length)],
        rep?.heightFt && ['Highest point above the ground', 'about ' + rep.heightFt + ' ft'],
        roof.date && ['Imagery from', roof.date],
      ].filter(Boolean)
    : [];

  return (
    <section className="rr" aria-labelledby="rrTitle">
      {roof && <div className="rr-watermark" aria-hidden="true">Guestimate Only</div>}
      <h4 id="rrTitle">{roof ? 'Your roof report' : 'Pick a shingle color'}</h4>

      {pic && (
        <figure className="rr-pic">
          <div className="rr-frame" style={{ aspectRatio: pic.w + ' / ' + pic.h }}>
            {src && <img src={src} alt={'Your roof from above' + (showColors && color ? ', shown in ' + color.name : '')} />}
            <svg viewBox={`0 0 ${pic.w} ${pic.h}`} aria-hidden="true">
              {(pic.sections || []).map((x, i) => (
                <path key={'s' + i} d={'M' + x.pts.map(([px, py]) => px + ' ' + py).join('L') + 'Z'} className={'rr-sec rr-sec-' + x.material.toLowerCase() + (x.extra ? ' rr-extra' : '')} />
              ))}
              <path d={outline} className="rr-outline" fillRule="evenodd" />
              {(pic.solar || []).map((pts, i) => (
                <path key={'p' + i} d={'M' + pts.map(([px, py]) => px + ' ' + py).join('L') + 'Z'} className="rr-solar" />
              ))}
              {(pic.lines || []).filter((l) => l.ft > 0.5).map((l, i) => (
                <line key={'e' + i} x1={l.a[0]} y1={l.a[1]} x2={l.b[0]} y2={l.b[1]} className="rr-edge" style={{ stroke: EDGE_COLOR[l.type], strokeWidth: Math.max(3, pic.w / 160) }} />
              ))}
              {(pic.measures || []).filter((m) => m.result).map((m) => {
                const sw = pic.w / 170;
                const [lx, ly] = m.tool === 'area' ? [m.pts.reduce((a, p) => a + p[0], 0) / m.pts.length, m.pts.reduce((a, p) => a + p[1], 0) / m.pts.length] : m.pts.length > 1 ? [(m.pts[0][0] + m.pts[1][0]) / 2, (m.pts[0][1] + m.pts[1][1]) / 2] : m.pts[0];
                return (
                  <g key={'m' + m.id} className="rr-ms">
                    {m.tool === 'area' ? <path d={'M' + m.pts.map((p) => p.join(' ')).join('L') + 'Z'} style={{ strokeWidth: sw }} /> : m.pts.length > 1 ? <line x1={m.pts[0][0]} y1={m.pts[0][1]} x2={m.pts[1][0]} y2={m.pts[1][1]} style={{ strokeWidth: sw }} /> : <circle cx={lx} cy={ly} r={sw * 2} />}
                    <text x={lx} y={ly} dy="-0.6em" style={{ fontSize: pic.w / 36, strokeWidth: pic.w / 160 }}>{measureShort(m)}</text>
                  </g>
                );
              })}
              {rep?.items.map((it, i) => (
                <g key={i} transform={`translate(${it.x} ${it.y})`}>
                  <circle r={Math.max(9, pic.w / 42)} className="rr-dot" />
                  <text dy="0.35em" style={{ fontSize: Math.max(10, pic.w / 46) }}>{i + 1}</text>
                </g>
              ))}
            </svg>
          </div>
          <figcaption>
            {showColors && color ? color.name + ' · ' : ''}From Google aerial imagery. Numbers mark raised items found on the roof.
            {pic.lines?.length ? ' Colored lines are the roof edges, by type.' : ''}
          </figcaption>
          {pic.lines?.length > 0 && rep?.edges && (
            <ul className="rr-key">
              {EDGE_TYPES.filter(([k]) => rep.edges[k] > 0.5).map(([k, label]) => (
                <li key={k}><i style={{ background: EDGE_COLOR[k] }} aria-hidden="true" />{label}</li>
              ))}
              {pic.solar?.length > 0 && <li><i style={{ background: '#7fb8ff' }} aria-hidden="true" />Solar panels</li>}
            </ul>
          )}
        </figure>
      )}

      {showColors && (
        <div className="rr-colors">
          <p className="rr-sub">
            {pic ? 'Tap a color to see it on your roof.' : 'Shingle colors we install.'} Every one is a cool roof color rated SRI 20 or higher.
          </p>
          <div className="rr-swatches" role="radiogroup" aria-label="Shingle color">
            <button type="button" role="radio" aria-checked={!color} className={'rr-sw rr-orig' + (!color ? ' on' : '')} onClick={() => setColor(null)}>
              <i aria-hidden="true" />
              <span>{pic ? 'Original' : 'None'}</span>
            </button>
            {ROOF_COLORS.map((c) => (
              <button
                type="button"
                role="radio"
                aria-checked={color?.id === c.id}
                key={c.id}
                className={'rr-sw' + (color?.id === c.id ? ' on' : '')}
                onClick={() => setColor(c)}
              >
                <i aria-hidden="true" style={{ background: c.hex }} />
                <span>{c.name}</span>
              </button>
            ))}
          </div>
          <p className="rr-note">Colors on screen are approximate. We bring physical samples to your free roof evaluation.</p>
        </div>
      )}

      {roof && (
        <>
          <dl className="rr-table">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          {rep?.edges && (
            <dl className="rr-table rr-edges">
              {EDGE_TYPES.filter(([k]) => rep.edges[k] > 0.5).map(([k, label]) => (
                <div key={k}>
                  <dt>{label}</dt>
                  <dd>{ftIn(rep.edges[k])}</dd>
                </div>
              ))}
              {rep.parapet && (
                <div>
                  <dt>Parapet wall height</dt>
                  <dd>{rep.parapet.avgFt ? (rep.parapet.minFt && rep.parapet.maxFt - rep.parapet.minFt > 0.4 ? `${rep.parapet.minFt.toFixed(1)}–${rep.parapet.maxFt.toFixed(1)} ft` : `about ${rep.parapet.avgFt.toFixed(1)} ft`) : 'measured on site'}</dd>
                </div>
              )}
            </dl>
          )}

          {facets.length > 0 && (
            <details className="rr-more">
              <summary>Roof sections ({facets.length})</summary>
              <table className="rr-facets">
                <thead>
                  <tr><th>#</th><th>Area</th><th>Pitch</th><th>Faces</th></tr>
                </thead>
                <tbody>
                  {facets.map((f, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{fmt(f.sqft)} sq ft</td>
                      <td>{f.rise}/12</td>
                      <td>{f.facing.replace('-facing', '')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          )}

          {rep && (
            <div className="rr-on">
              <h5>On the roof</h5>
              <ul>
                <li>
                  {rep.solar
                    ? `Solar panels on about ${fmt(rep.solar.sqft)} sq ft of the roof (about ${rep.solar.panels} panels). Panels have to come off for a full roof replacement; ask us how we work around them.`
                    : rep.panels
                      ? `Solar panels on about ${fmt(rep.panels.sqft)} sq ft of the roof. Panels have to come off for a full roof replacement; ask us how we work around them.`
                      : 'No solar panels found on the imagery.'}
                </li>
                <li>
                  {rep.items.length
                    ? `${rep.items.length} raised item${rep.items.length > 1 ? 's' : ''} found (chimneys, vents, AC units or skylights). Each one needs flashing on a new roof.`
                    : 'No raised items found on the imagery.'}
                </li>
                {likelyMaterial(rep, roof?.rise || 0) && <li>Likely roof material: {likelyMaterial(rep, roof?.rise || 0)} (from the colors on the roof and its pitch).</li>}
                {rep.trees && (rep.trees.overSqft > 0 || rep.trees.nearSqft > 0) && (
                  <li>Trees: about {fmt(rep.trees.overSqft)} sq ft of branches over the roof and {fmt(rep.trees.nearSqft)} sq ft against its edge. Branches drop leaves and hold moisture; a tree service can trim them back.</li>
                )}
                {rep.lowSpots?.length > 0 && (
                  <li>{rep.lowSpots.length} possible low spot{rep.lowSpots.length > 1 ? 's' : ''} on the flat part of the roof, where water may stand after rain (up to about {Math.max(...rep.lowSpots.map((x) => x.depthIn))} in. deep).</li>
                )}
              </ul>
              {rep.items.length > 0 && (
                <ol className="rr-items">
                  {rep.items.map((it, i) => (
                    <li key={i}>
                      <b>{i + 1}</b> {it.kind === 'large' ? 'Larger item' : 'Small item'}, about {it.sizeFt[0]} × {it.sizeFt[1]} ft, {it.riseFt} ft above the roof
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}

          {pic?.measures?.some((m) => m.result) && (
            <div className="rr-on">
              <h5>Measurements</h5>
              <ol className="rr-items">
                {pic.measures.filter((m) => m.result).map((m, i) => (
                  <li key={m.id}><b>{i + 1}</b> {TOOLS.find(([k]) => k === m.tool)?.[1]}: {measureText(m)}</li>
                ))}
              </ol>
            </div>
          )}

          <p className="rr-note">
            Read from satellite imagery and Google&rsquo;s roof data, so every number here is approximate. Trees, shade and the imagery date can
            hide or change things, and small pipes and vents often don&rsquo;t show. A roofer checks it all at your free roof evaluation.
          </p>
        </>
      )}
    </section>
  );
}
