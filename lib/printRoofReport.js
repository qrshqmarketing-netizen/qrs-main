// Instant Quote: a printable roof report for the visitor (owner, December 8 2026). Builds one page in a hidden iframe and opens the
// browser's print dialog (where "Save as PDF" is one of the choices): the roof from above with the outline, the marked sections,
// other buildings and the numbered raised items drawn on it, the measurements, the roof sides, what is on the roof, and the ballpark
// price ranges. Nothing is sent anywhere. Every figure is labelled approximate, as on screen.

import { paintPicture } from '@/lib/roofImagery';
import { BUSINESS, PHONE } from '@/data/site';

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
  for (const ring of [pic.outline, ...(pic.holes || [])]) {
    if (!ring || ring.length < 3) continue;
    path(ring);
    ctx.lineWidth = lw * 1.4;
    ctx.strokeStyle = '#f2b632';
    ctx.stroke();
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

const table = (rows) =>
  `<table>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`;

export function printRoofReport({ roof, imagery, areaSqft, adjusted, mix, sides = [], estimates = [], priceMeta = '' }) {
  if (typeof document === 'undefined' || !roof) return;
  const pic = imagery?.picture || null;
  const rep = imagery?.report || null;
  const area = areaSqft || roof.sqft;
  const items = rep?.items || [];
  const large = items.filter((it) => it.kind === 'large').length;

  const measurements = [
    [adjusted ? 'Roof area (outline adjusted)' : 'Roof area (measured)', fmt(area) + ' sq ft'],
    ...(mix || []).map((x) => [x.material + ' (as marked)', fmt(x.sqft) + ' sq ft']),
    ['Roofing squares', (area / 100).toFixed(1)],
    ['With 10% for waste', ((area * 1.1) / 100).toFixed(1) + ' squares'],
    rep && ['Roof footprint, seen from above', fmt(rep.footprintSqft) + ' sq ft'],
    rep && ['Roof edge, around the outline', fmt(rep.edgeFt) + ' ft'],
    ['Main pitch', roof.rise + '/12'],
    rep?.heightFt && ['Highest point above the ground', 'about ' + rep.heightFt + ' ft'],
    roof.date && ['Imagery from', roof.date],
  ].filter(Boolean);

  const onRoof = rep
    ? [
        ['Solar panels', rep.panels ? 'about ' + fmt(rep.panels.sqft) + ' sq ft' : 'none found'],
        ['Equipment and larger items (AC units, skylights, hatches)', large ? String(large) : 'none found'],
        ['Small items (vents, pipes, chimneys)', items.length - large ? String(items.length - large) : 'none found'],
      ]
    : [];

  const printed = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const logo = location.origin + '/images/logo/qrs-logo-official-v2.webp';

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Roof report: ${esc(roof.label)}</title>
<style>
@page{size:letter;margin:14mm}
*{box-sizing:border-box}
body{margin:0;font:11pt/1.45 Arial,Helvetica,sans-serif;color:#13202e}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #f2b632;padding-bottom:8px;margin-bottom:12px}
header img{height:42px}
header div{text-align:right;font-size:9pt;color:#4a5a6a}
h1{font-size:17pt;margin:0 0 2px}
.addr{margin:0 0 10px;color:#4a5a6a}
h2{font-size:11pt;text-transform:uppercase;letter-spacing:.06em;margin:16px 0 6px;color:#031c38;break-after:avoid}
figure{margin:0 0 6px;break-inside:avoid}
figure img{display:block;width:100%;max-height:118mm;object-fit:contain;border:1px solid #d7dde3;border-radius:6px}
figcaption{font-size:8.5pt;color:#5b6b7b;margin-top:4px}
.key{display:flex;flex-wrap:wrap;gap:12px;font-size:8.5pt;color:#4a5a6a;margin-top:4px}
.key i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:-1px;border:1px solid #9aa8b5}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}
table{width:100%;border-collapse:collapse;font-size:10pt;break-inside:avoid}
th,td{text-align:left;padding:4px 0;border-bottom:1px solid #e3e8ec;vertical-align:top}
td{text-align:right;font-weight:700;white-space:nowrap;padding-left:10px}
th{font-weight:400}
ol{margin:0;padding-left:18px;font-size:9.5pt}
.price{border:1px solid #d7dde3;border-left:4px solid #f2b632;border-radius:6px;padding:8px 12px;break-inside:avoid}
.price b{font-size:14pt}
.note{font-size:8.5pt;color:#5b6b7b;margin-top:14px;border-top:1px solid #e3e8ec;padding-top:8px}
</style></head><body>
<header><img src="${esc(logo)}" alt="${esc(BUSINESS.name)}"><div>${esc(BUSINESS.legalName)}<br>${esc(PHONE)} · ${esc(BUSINESS.email)}<br>CSLB Lic. #${esc(BUSINESS.license)}</div></header>
<h1>Your roof report</h1>
<p class="addr">${esc(roof.label)} · Printed ${esc(printed)}</p>
${pic ? `<figure><img src="${pictureWithMarks(pic, rep)}" alt="The roof from above">
<figcaption>From Google aerial imagery. Gold line: the roof we measured. Numbers mark raised items found on the roof.</figcaption>
<div class="key">${pic.sections?.length ? Object.keys(COLORS).filter((m) => pic.sections.some((s) => s.material === m)).map((m) => `<span><i style="background:${COLORS[m]}"></i>${m}</span>`).join('') + (pic.sections.some((s) => s.extra) ? '<span><i style="background:#fff;border-color:#f2b632"></i>Other building</span>' : '') : ''}</div></figure>` : ''}
<div class="cols">
<div><h2>Measurements</h2>${table(measurements)}</div>
<div>${sides.length ? `<h2>Roof sides</h2>${table(sides.map((g) => [g.label + ' · ' + g.pitch + (g.count > 1 ? ' · ' + g.count + ' sections' : ''), fmt(g.sqft) + ' sq ft']))}` : ''}
${onRoof.length ? `<h2>On the roof</h2>${table(onRoof)}` : ''}</div>
</div>
${items.length ? `<h2>Raised items on the picture</h2><ol>${items.map((it) => `<li>${it.kind === 'large' ? 'Larger item' : 'Small item'}, about ${esc(it.sizeFt[0])} × ${esc(it.sizeFt[1])} ft, ${esc(it.riseFt)} ft above the roof</li>`).join('')}</ol>` : ''}
${estimates.length ? `<h2>Ballpark price</h2><div class="price">${estimates.map((e) => `<div>${esc(e.label)}: <b>${esc(e.range)}</b></div>`).join('')}${priceMeta ? `<div style="font-size:9pt;color:#5b6b7b">${esc(priceMeta)}</div>` : ''}</div>` : ''}
<p class="note">For education and ballpark estimates only. Measurements, pitch and items are read from satellite imagery and Google's roof data and can be off: trees, shade and the imagery date change what it sees, and small pipes and vents often don't show. This is not a quote, a bid or a roof inspection. Your actual price comes in a written scope after a free roof evaluation by a roofer on site. Call ${esc(PHONE)} or visit qualityroofingspecialists.com.</p>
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
