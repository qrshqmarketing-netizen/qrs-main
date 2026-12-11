// Instant Quote: a printable roof report (owner, December 8 2026; laid out after a Roofr report the owner liked; only signed-in team
// members see the buttons that open it). Builds the pages in a hidden iframe and opens the browser's print dialog (where "Save as PDF" is
// one of the choices): 1) the roof from above with the outline, sections, other buildings, solar panel areas and raised items, and the
// measurements; 2) a line diagram of the roof edges by type with their lengths, and the parapet walls with their heights; 3) area by
// pitch, the waste table and the solar panel areas; 4) material quantities for a shingle roof, and the ballpark price when given.
// Nothing is sent anywhere. Every figure is labelled approximate, as on screen.

import { paintPicture } from '@/lib/roofImagery';
import { EDGE_TYPES, EDGE_COLOR, WASTE_STEPS, edgeTotals, ftIn, parapetSummary, shingleMaterials } from '@/lib/roofEdges';
import { BUSINESS, PHONE } from '@/data/site';
import { TOOLS, measureShort, measureText } from '@/lib/roofMeasure';
import { likelyMaterial } from '@/lib/roofShape';

const fmt = (n) => Math.round(n).toLocaleString('en-US');
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const COLORS = { Shingle: '#3b82c4', Tile: '#c2562e', Flat: '#f4f6f8' };

// The roof picture with everything drawn on it, as one JPEG
function pictureWithMarks(pic, rep) {
  const canvas = paintPicture(pic, null);
  const ctx = canvas.getContext('2d');
  const lw = Math.max(2, pic.w / 260);
  const path = (pts) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
  };
  for (const s of pic.sections || []) {
    path(s.pts);
    ctx.globalAlpha = 0.38;
    ctx.fillStyle = COLORS[s.material] || '#ffffff';
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.lineWidth = lw;
    ctx.strokeStyle = s.extra ? '#f2b632' : COLORS[s.material] || '#ffffff';
    ctx.stroke();
  }
  for (const ring of pic.solar || []) {
    if (ring.length < 3) continue;
    path(ring);
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#14285a';
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.setLineDash([lw * 2, lw * 1.5]);
    ctx.lineWidth = lw;
    ctx.strokeStyle = '#7fb8ff';
    ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const ring of [pic.outline, ...(pic.holes || [])]) {
    if (!ring || ring.length < 3) continue;
    path(ring);
    ctx.lineWidth = lw * 1.4;
    ctx.strokeStyle = '#f2b632';
    ctx.stroke();
  }
  // Measurements (lib/roofMeasure.js), in cyan with their short result
  for (const m of (pic.measures || []).filter((x) => x.result)) {
    ctx.strokeStyle = '#00a8d6';
    ctx.fillStyle = 'rgba(0,168,214,.15)';
    ctx.lineWidth = lw * 1.2;
    if (m.tool === 'area') { path(m.pts); ctx.fill(); ctx.stroke(); }
    else if (m.pts.length > 1) { ctx.beginPath(); ctx.moveTo(...m.pts[0]); ctx.lineTo(...m.pts[1]); ctx.stroke(); }
    const [lx, ly] = m.tool === 'area' ? [m.pts.reduce((a, q) => a + q[0], 0) / m.pts.length, m.pts.reduce((a, q) => a + q[1], 0) / m.pts.length] : m.pts.length > 1 ? [(m.pts[0][0] + m.pts[1][0]) / 2, (m.pts[0][1] + m.pts[1][1]) / 2] : m.pts[0];
    const fs = Math.max(11, pic.w / 42);
    ctx.font = `700 ${Math.round(fs)}px Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.lineWidth = fs / 4;
    ctx.strokeStyle = '#031c38';
    ctx.strokeText(measureShort(m), lx, ly - lw * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(measureShort(m), lx, ly - lw * 2);
  }
  const r = Math.max(9, pic.w / 42);
  (rep?.items || []).forEach((it, i) => {
    ctx.beginPath();
    ctx.arc(it.x, it.y, r, 0, Math.PI * 2);
    ctx.fillStyle = '#031c38';
    ctx.fill();
    ctx.lineWidth = lw * 0.8;
    ctx.strokeStyle = '#f2b632';
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(r * 1.1)}px Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), it.x, it.y + 1);
  });
  return canvas.toDataURL('image/jpeg', 0.9);
}

// The roof edges as a line diagram on white, each edge in its type's color with its length in feet (edges under 3 ft unlabeled)
function edgeDiagram(pic) {
  const lines = (pic.lines || []).filter((l) => l.ft > 0.2);
  const pts = [...lines.flatMap((l) => [l.a, l.b]), ...(pic.solar || []).flat()];
  if (!pts.length) return '';
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const pad = Math.max(x1 - x0, y1 - y0) * 0.08 + 8;
  x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const W = x1 - x0, H = y1 - y0, u = Math.max(W, H) / 600; // one "screen pixel" of the diagram
  const solar = (pic.solar || []).map((r) => `<path d="M${r.map((p) => p.join(' ')).join('L')}Z" fill="#e8f1ff" stroke="#7fb8ff" stroke-width="${1.5 * u}" stroke-dasharray="${4 * u} ${3 * u}"/>`).join('');
  const roof = `<path d="M${pic.outline.map((p) => p.join(' ')).join('L')}Z" fill="#f4f6f8"/>`;
  const strokes = lines.map((l) => `<line x1="${l.a[0]}" y1="${l.a[1]}" x2="${l.b[0]}" y2="${l.b[1]}" stroke="${EDGE_COLOR[l.type]}" stroke-width="${3.2 * u}" stroke-linecap="round"/>`).join('');
  const labels = lines.filter((l) => l.ft >= 3).map((l) => {
    const mx = (l.a[0] + l.b[0]) / 2, my = (l.a[1] + l.b[1]) / 2;
    let ang = (Math.atan2(l.b[1] - l.a[1], l.b[0] - l.a[0]) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang < -90) ang += 180;
    const t = Math.round(l.ft) + (l.type === 'parapet' && l.rimFt ? ` · ${l.rimFt.toFixed(1)} ft h` : '');
    return `<text x="${mx}" y="${my}" transform="rotate(${ang} ${mx} ${my})" dy="${-4 * u}" font-size="${11 * u}" text-anchor="middle" fill="#13202e" stroke="#fff" stroke-width="${3 * u}" paint-order="stroke" font-family="Arial">${t}</text>`;
  }).join('');
  // North arrow (the picture is north up)
  const nx = x1 - 22 * u, ny = y0 + 30 * u;
  const north = `<g><path d="M${nx} ${ny - 16 * u}L${nx + 7 * u} ${ny + 6 * u}L${nx} ${ny + 2 * u}L${nx - 7 * u} ${ny + 6 * u}Z" fill="#031c38"/><text x="${nx}" y="${ny + 20 * u}" font-size="${10 * u}" text-anchor="middle" font-family="Arial" fill="#031c38">N</text></g>`;
  return `<svg viewBox="${x0} ${y0} ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="dia">${roof}${solar}${strokes}${labels}${north}</svg>`;
}

const pct = (n) => Math.round(n * 100) + '%';

const table = (rows) =>
  `<table>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`;

export function printRoofReport({ roof, imagery, areaSqft, adjusted, mix, sides = [], estimates = [], priceMeta = '' }) {
  if (typeof document === 'undefined' || !roof) return;
  const pic = imagery?.picture || null;
  const rep = imagery?.report || null;
  const area = areaSqft || roof.sqft;
  const items = rep?.items || [];
  const large = items.filter((it) => it.kind === 'large').length;
  const lines = pic?.lines || [];
  const totals = rep?.edges || (lines.length ? edgeTotals(lines) : null);
  const parapet = rep?.parapet || (lines.length ? parapetSummary(lines) : null);
  const solar = rep?.solar || null;
  const wallSqft = Math.round(parapet?.wallSqft || 0); // parapet walls: inside face and top, counted in the squares
  const total = area + wallSqft;

  // Area by pitch, from Google's roof sections (near-vertical readings over 14/12 left out), scaled to the roof area shown
  const facets = (roof.facets || []).filter((f) => f.rise <= 14);
  const fTotal = facets.reduce((t, f) => t + f.sqft, 0) || 1;
  const byRise = new Map();
  for (const f of facets) byRise.set(f.rise, (byRise.get(f.rise) || 0) + (f.sqft / fTotal) * area);
  const pitchRows = [...byRise].sort((a, b) => a[0] - b[0]);
  const flatSqft = pitchRows.filter(([r]) => r < 2).reduce((t, [, a]) => t + a, 0);
  const pitchedSqft = Math.max(0, area - flatSqft);
  let predominant = roof.rise;
  for (const [r, a] of byRise) if (a > (byRise.get(predominant) || 0)) predominant = r;

  const measurements = [
    [adjusted ? 'Total roof area (measured + added roof)' : 'Total roof area', fmt(area) + ' sq ft'],
    ...(mix || []).map((x) => [x.material + (x.auto ? ' (found)' : ' (as marked)'), fmt(x.sqft) + ' sq ft']),
    ['Pitched roof area', fmt(pitchedSqft) + ' sq ft'],
    ['Flat roof area', fmt(flatSqft) + ' sq ft'],
    wallSqft > 0 && ['Parapet walls (inside face and top)', fmt(wallSqft) + ' sq ft'],
    [wallSqft > 0 ? 'Roofing squares, parapet walls included' : 'Roofing squares', (total / 100).toFixed(1)],
    ['Predominant pitch', predominant + '/12'],
    ['Roof sections Google measured', String(facets.length)],
    rep && ['Roof footprint, seen from above', fmt(rep.footprintSqft) + ' sq ft'],
    rep?.heightFt && ['Highest point above the ground', 'about ' + rep.heightFt + ' ft'],
    roof.date && ['Imagery from', roof.date],
  ].filter(Boolean);

  const onRoof = rep
    ? [
        ['Solar panels', solar ? `about ${fmt(solar.sqft)} sq ft, about ${solar.panels} panels` : rep.panels ? 'about ' + fmt(rep.panels.sqft) + ' sq ft' : 'none found'],
        ['Equipment and larger items (AC units, skylights, hatches)', large ? String(large) : 'none found'],
        ['Small items (vents, pipes, chimneys)', items.length - large ? String(items.length - large) : 'none found'],
        likelyMaterial(rep, roof.rise || 0) && ['Likely material (colors and pitch)', likelyMaterial(rep, roof.rise || 0)],
        ['Trees over the roof', rep.trees ? `about ${fmt(rep.trees.overSqft)} sq ft over, ${fmt(rep.trees.nearSqft)} at the edge` : 'none found'],
        rep.lowSpots?.length && ['Possible low spots (flat parts)', `${rep.lowSpots.length}, up to about ${Math.max(...rep.lowSpots.map((x) => x.depthIn))} in. deep`],
      ].filter(Boolean)
    : [];

  const edgeRows = totals
    ? [
        ...EDGE_TYPES.filter(([k]) => totals[k] > 0.5).map(([k, label]) => [`<i style="background:${EDGE_COLOR[k]}"></i>${esc(label)}`, ftIn(totals[k])]),
        totals.eave + totals.rake > 0.5 && ['Eaves + rakes', ftIn(totals.eave + totals.rake)],
      ].filter(Boolean)
    : [];
  const parapetRuns = lines.filter((l) => l.type === 'parapet' && l.ft >= 1);
  const wasteHead = WASTE_STEPS.map((w) => `<th>${pct(w)}</th>`).join('');
  const wasteRows = (label, sqftV) =>
    `<tr><th>${label} area (sq ft)</th>${WASTE_STEPS.map((w) => `<td>${fmt(sqftV * (1 + w))}</td>`).join('')}</tr>` +
    `<tr><th>Squares</th>${WASTE_STEPS.map((w) => `<td>${((sqftV * (1 + w)) / 100).toFixed(1)}</td>`).join('')}</tr>`;
  const matWaste = [0, 0.1, 0.15, 0.2];
  const mats = totals && pitchedSqft > 50 ? matWaste.map((w) => shingleMaterials(pitchedSqft, totals, w)) : null;

  const printed = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const logo = location.origin + '/images/logo/qrs-logo-official-v2.webp';
  const head = `<header><img src="${esc(logo)}" alt="${esc(BUSINESS.name)}"><div>${esc(BUSINESS.legalName)}<br>${esc(PHONE)} · ${esc(BUSINESS.email)}<br>CSLB Lic. #${esc(BUSINESS.license)}</div></header>`;
  const sub = `<p class="addr">${esc(roof.label)} · Printed ${esc(printed)}</p>`;
  const note = `<p class="note">For education and ballpark estimates only. Measurements, pitch, edges and items are read from satellite imagery and Google's roof data and can be off: trees, shade and the imagery date change what it sees, and small pipes and vents often don't show. Ridges, hips and valleys are measured on site. This is not a quote, a bid or a roof inspection. Call ${esc(PHONE)} or visit qualityroofingspecialists.com.</p>`;

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Roof report: ${esc(roof.label)}</title>
<style>
@page{size:letter;margin:14mm}
*{box-sizing:border-box}
body{margin:0;font:11pt/1.45 Arial,Helvetica,sans-serif;color:#13202e}
.wm{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;pointer-events:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.wm span{transform:rotate(-32deg);white-space:nowrap;font:800 54pt/1 Arial,Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:rgba(196,38,48,.12)}
.page{break-after:page}
.page:last-child{break-after:auto}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #f2b632;padding-bottom:8px;margin-bottom:12px}
header img{height:42px}
header div{text-align:right;font-size:9pt;color:#4a5a6a}
h1{font-size:19pt;margin:0 0 2px;color:#031c38}
.addr{margin:0 0 10px;color:#4a5a6a}
.stats{display:flex;gap:10px;margin:0 0 12px}
.stats div{flex:1;border:1px solid #d7dde3;border-radius:6px;padding:8px 10px}
.stats b{display:block;font-size:15pt;color:#031c38}
.stats span{font-size:8.5pt;color:#5b6b7b;text-transform:uppercase;letter-spacing:.04em}
h2{font-size:11pt;text-transform:uppercase;letter-spacing:.06em;margin:16px 0 6px;color:#031c38;break-after:avoid}
figure{margin:0 0 6px;break-inside:avoid}
figure img{display:block;width:100%;max-height:120mm;object-fit:contain;border:1px solid #d7dde3;border-radius:6px}
figcaption{font-size:8.5pt;color:#5b6b7b;margin-top:4px}
.key{display:flex;flex-wrap:wrap;gap:12px;font-size:8.5pt;color:#4a5a6a;margin-top:4px}
.key i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:-1px;border:1px solid #9aa8b5}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}
table{width:100%;border-collapse:collapse;font-size:10pt;break-inside:avoid}
th,td{text-align:left;padding:4px 0;border-bottom:1px solid #e3e8ec;vertical-align:top}
td{text-align:right;font-weight:700;white-space:nowrap;padding-left:10px}
th{font-weight:400}
th i{display:inline-block;width:14px;height:4px;border-radius:2px;margin-right:6px;vertical-align:3px}
.grid th,.grid td{text-align:right;padding:4px 6px;font-weight:400}
.grid th:first-child{text-align:left;padding-left:0}
.grid thead th{font-weight:700;color:#031c38;border-bottom:2px solid #d7dde3}
.grid .rec{background:#fff7e0}
.dia{display:block;width:100%;max-height:150mm;border:1px solid #d7dde3;border-radius:6px;background:#fff}
ol{margin:0;padding-left:18px;font-size:9.5pt}
.price{border:1px solid #d7dde3;border-left:4px solid #f2b632;border-radius:6px;padding:8px 12px;break-inside:avoid}
.price b{font-size:14pt}
.small{font-size:8.5pt;color:#5b6b7b;margin:6px 0 0}
.note{font-size:8.5pt;color:#5b6b7b;margin-top:14px;border-top:1px solid #e3e8ec;padding-top:8px}
</style></head><body>
<div class="wm" aria-hidden="true"><span>Guestimate Only</span></div>
<section class="page">
${head}
<h1>Roof report</h1>
${sub}
<div class="stats"><div><b>${fmt(area)} sq ft</b><span>Total roof area</span></div><div><b>${(total / 100).toFixed(1)}</b><span>${wallSqft > 0 ? 'Squares with parapets' : 'Squares'}</span></div><div><b>${predominant}/12</b><span>Predominant pitch</span></div>${totals ? `<div><b>${fmt(totals.eave + totals.rake + totals.edge + totals.parapet + totals.wall + totals.unknown)} ft</b><span>Roof edges</span></div>` : ''}</div>
${pic ? `<figure><img src="${pictureWithMarks(pic, rep)}" alt="The roof from above">
<figcaption>From Google aerial imagery. Gold line: the roof we measured. Numbers mark raised items found on the roof${pic.solar?.length ? '; dashed blue: solar panel areas' : ''}.</figcaption>
<div class="key">${pic.sections?.length ? Object.keys(COLORS).filter((m) => pic.sections.some((s) => s.material === m)).map((m) => `<span><i style="background:${COLORS[m]}"></i>${m}</span>`).join('') + (pic.sections.some((s) => s.extra) ? '<span><i style="background:#fff;border-color:#f2b632"></i>Other building</span>' : '') : ''}</div></figure>` : ''}
<div class="cols">
<div><h2>Measurements</h2>${table(measurements)}</div>
<div>${onRoof.length ? `<h2>On the roof</h2>${table(onRoof)}` : ''}
${sides.length ? `<h2>Roof sides</h2>${table(sides.map((g) => [g.label + ' · ' + g.pitch + (g.count > 1 ? ' · ' + g.count + ' sections' : ''), fmt(g.sqft) + ' sq ft']))}` : ''}</div>
</div>
${(pic?.measures || []).some((m) => m.result) ? `<h2>Measurements taken</h2><ol>${pic.measures.filter((m) => m.result).map((m) => `<li><b>${esc(TOOLS.find(([k]) => k === m.tool)?.[1])}:</b> ${esc(measureText(m))}</li>`).join('')}</ol>` : ''}
${items.length ? `<h2>Raised items on the picture</h2><ol>${items.map((it) => `<li>${it.kind === 'large' ? 'Larger item' : 'Small item'}, about ${esc(it.sizeFt[0])} × ${esc(it.sizeFt[1])} ft, ${esc(it.riseFt)} ft above the roof</li>`).join('')}</ol>` : ''}
</section>
${totals && pic ? `<section class="page">
${head}
<h1>Length measurement report</h1>
${sub}
${edgeDiagram(pic)}
<p class="small">Lengths in feet, along the roof. Rakes and sloped edges are longer than they look from above. Ridges, hips and valleys inside the roof are measured on site.</p>
<div class="cols">
<div><h2>Roof edges</h2><table>${edgeRows.map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join('')}</table></div>
<div>${parapet ? `<h2>Parapet walls</h2>${table([
    ['Total length', ftIn(parapet.ft)],
    parapet.avgFt && ['Average height', parapet.avgFt.toFixed(1) + ' ft'],
    parapet.minFt && parapet.maxFt - parapet.minFt > 0.2 && ['Lowest to highest', parapet.minFt.toFixed(1) + '–' + parapet.maxFt.toFixed(1) + ' ft'],
    parapet.unknownFt > 0.5 && ['Height not measured on', ftIn(parapet.unknownFt)],
    parapet.avgFt && ['Wall face (length × height)', fmt(parapetRuns.reduce((t, l) => t + l.ft * (l.rimFt || 0), 0)) + ' sq ft'],
    wallSqft > 0 && ['Roofing area (inside face and top, in the squares)', fmt(wallSqft) + ' sq ft'],
  ].filter(Boolean))}
${parapetRuns.length > 1 ? `<table class="grid" style="margin-top:8px"><thead><tr><th>Run</th><th>Length</th><th>Height</th></tr></thead><tbody>${parapetRuns.map((l, i) => `<tr><th>${i + 1}</th><td>${ftIn(l.ft)}</td><td>${l.rimFt ? l.rimFt.toFixed(1) + ' ft' : 'on site'}</td></tr>`).join('')}</tbody></table>` : ''}` : '<h2>Parapet walls</h2><p class="small">No parapet walls found along the outline.</p>'}</div>
</div>
</section>` : ''}
<section class="page">
${head}
<h1>Area and pitch</h1>
${sub}
<div class="cols">
<div><h2>Area by pitch</h2><table class="grid"><thead><tr><th>Pitch</th><th>Area (sq ft)</th><th>Squares</th></tr></thead><tbody>${pitchRows.map(([r, a]) => `<tr><th>${r < 2 ? 'Flat (' + r + '/12)' : r + '/12'}</th><td>${fmt(a)}</td><td>${(a / 100).toFixed(1)}</td></tr>`).join('')}</tbody></table></div>
<div>${solar ? `<h2>Solar panels</h2>${table([['Panel area', fmt(solar.sqft) + ' sq ft'], ['Panels, roughly', String(solar.panels)], ['Arrays', String(solar.areas.length)]])}<p class="small">Panels counted at about 19 sq ft each. Panels come off for a full roof replacement and go back on after.</p>` : ''}</div>
</div>
<h2>Waste table</h2>
<table class="grid"><thead><tr><th>Waste</th>${wasteHead}</tr></thead><tbody>${pitchedSqft > 1 ? wasteRows('Pitched', pitchedSqft) : ''}${flatSqft > 1 ? wasteRows('Flat', flatSqft) : ''}${wallSqft > 0 ? wasteRows('Parapet wall', wallSqft) : ''}${wallSqft > 0 || (pitchedSqft > 1 && flatSqft > 1) ? wasteRows('Total', total) : ''}</tbody></table>
<p class="small">Our ballpark price uses 10% for waste. A roof with many hips, valleys and dormers needs more; a simple gable roof less.</p>
${mats ? `<h2>Material calculations, shingle roof</h2>
<table class="grid"><thead><tr><th>Product</th><th>Unit</th>${matWaste.map((w) => `<th>Waste ${pct(w)}</th>`).join('')}</tr></thead><tbody>${mats[0].map(([name, unit], r) => `<tr><th>${esc(name)}</th><td>${esc(unit)}</td>${mats.map((m) => `<td>${m[r][2]}</td>`).join('')}</tr>`).join('')}</tbody></table>
<p class="small">From the pitched area and the eaves and rakes only. Hip and ridge cap, valley metal and ice and water membrane depend on the ridges, hips and valleys, measured on site. Check every quantity before ordering.</p>` : ''}
${estimates.length ? `<h2>Ballpark price</h2><div class="price">${estimates.map((e) => `<div>${esc(e.label)}: <b>${esc(e.range)}</b></div>`).join('')}${priceMeta ? `<div style="font-size:9pt;color:#5b6b7b">${esc(priceMeta)}</div>` : ''}</div>` : ''}
${note}
</section>
</body></html>`;

  const frame = document.createElement('iframe');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
  document.body.appendChild(frame);
  const doc = frame.contentDocument;
  doc.open();
  doc.write(html);
  doc.close();
  const go = () => {
    try {
      frame.contentWindow.focus();
      frame.contentWindow.print();
    } finally {
      setTimeout(() => frame.remove(), 60000);
    }
  };
  // Print once the pictures are in
  const imgs = [...doc.images];
  let left = imgs.length;
  if (!left) return go();
  const done = () => --left === 0 && go();
  imgs.forEach((img) => (img.complete ? done() : (img.onload = img.onerror = done)));
}
