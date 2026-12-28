// The map behind each location page's hero (owner, December 28 2026): one picture per city and county page in public/images/location-maps/<slug>.webp.
//   node --no-warnings --import ./scripts/alias.mjs scripts/location-maps.mjs [slug …]      (no slug = the ones that have no picture yet)
// OpenStreetMap tiles are laid out around the place, repainted in the site's navy and gold (roads gold, water deep navy, names pale), and a gold pin or the
// county's gold outline is drawn on. The place sits right of the middle (PIN), clear of the heading; on phones HeroFilm.css shows that part.
// A new location page: add its row to data/locations.js, run this, commit the picture. The page shows "© OpenStreetMap contributors", which the map's
// license requires. Tiles are kept in the system's temp folder, so a second run asks for nothing again; please don't raise the pace.
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { LOCATIONS, REGIONS } from '@/data/locations';
import { SANTA_CLARA_OUTLINE, SERVICE_AREA_OUTLINE } from '@/data/serviceAreaOutline';

const W = 1920, H = 960, PIN = [0.66, 0.4];
const OUT = new URL('../public/images/location-maps/', import.meta.url).pathname;
const CACHE = join(tmpdir(), 'location-map-tiles');
const ZOOM = { 'los-angeles': 13, 'san-jose': 13, 'long-beach': 13 }; // the big cities one step further out
const SHAPE = {
  'la-county': 'Los Angeles County',
  'orange-county': 'Orange County',
  'riverside-county': 'Western Riverside County',
  'san-bernardino-county': 'Southwest San Bernardino County',
  'santa-clara-county': 'Santa Clara County',
};

const world = (lat, lng, z) => {
  const n = 2 ** z * 256, s = Math.sin((lat * Math.PI) / 180);
  return [((lng + 180) / 360) * n, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n];
};
const tile = async (z, x, y) => {
  const file = join(CACHE, `${z}-${x}-${y}.png`);
  try { return await readFile(file); } catch { /* not here yet */ }
  const r = await fetch(`https://tile.openstreetmap.org/${z}/${x}/${y}.png`, { headers: { 'User-Agent': 'static-map-build/1.0' }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`tile ${z}/${x}/${y}: ${r.status}`);
  const b = Buffer.from(await r.arrayBuffer());
  await writeFile(file, b);
  return b;
};

// OpenStreetMap's own colors -> ours; anything in between is mixed from the nearest ones
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const PAINT = [
  ['#f2efe9', '#0a2f58'], ['#e0dfdf', '#0b3461'], ['#ebdbe8', '#0c3563'], ['#f2dad9', '#0d3766'], ['#d9d0c9', '#10406f'], // land, homes, works, shops, buildings
  ['#aad3df', '#021b38'], // water
  ['#c8facc', '#0b3d62'], ['#cdebb0', '#0b3b5f'], ['#add19e', '#0a3856'], ['#def6c0', '#0c3f62'], ['#c8d7ab', '#0a3856'], ['#eeeeee', '#10406f'], // parks, hills, golf, parking
  ['#e892a2', '#d9ba77'], ['#dc2a67', '#b3934f'], ['#f9b29c', '#cbac6a'], ['#c84e2f', '#a58645'], // freeways and their edges
  ['#fcd6a4', '#a9925f'], ['#a06b00', '#8a7440'], ['#f7fabf', '#738297'], ['#707d05', '#54667e'], // main roads
  ['#ffffff', '#2a5a8f'], ['#bbbbbb', '#1a477a'], ['#000000', '#dbe6f3'], ['#555555', '#a9bdd4'], ['#777777', '#8fa8c4'], // streets, their edges, names
].map(([a, b]) => [hex(a), hex(b)]);
const seen = new Map();
const paint = (r, g, b) => {
  const key = (r << 16) | (g << 8) | b;
  if (seen.has(key)) return seen.get(key);
  let sum = 0;
  const c = [0, 0, 0];
  for (const [from, to] of PAINT) {
    const w = 1 / ((r - from[0]) ** 2 + (g - from[1]) ** 2 + (b - from[2]) ** 2 + 4) ** 2;
    sum += w;
    for (let i = 0; i < 3; i++) c[i] += to[i] * w;
  }
  const out = c.map((v) => Math.round(v / sum));
  seen.set(key, out);
  return out;
};

const rings = (slug) => {
  const f = [...SERVICE_AREA_OUTLINE.features, ...SANTA_CLARA_OUTLINE.features].find((x) => x.properties?.name === SHAPE[slug]);
  const all = f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map((p) => p[0]);
  return all.sort((a, b) => b.length - a.length);
};

async function draw(slug, z, mid, anchor, mark) {
  const [cx, cy] = world(mid[0], mid[1], z);
  const ox = Math.round(cx - W * anchor[0]), oy = Math.round(cy - H * anchor[1]);
  const jobs = [];
  for (let y = Math.floor(oy / 256); y <= (oy + H) / 256; y++) for (let x = Math.floor(ox / 256); x <= (ox + W) / 256; x++) jobs.push([x, y]);
  const parts = [];
  while (jobs.length) parts.push(...(await Promise.all(jobs.splice(0, 4).map(async ([x, y]) => {
    // sharp only places pictures that fit, so the outer tiles are cut to size
    const left = x * 256 - ox, top = y * 256 - oy;
    const cut = { left: Math.max(0, -left), top: Math.max(0, -top) };
    cut.width = Math.min(256, W - left) - cut.left;
    cut.height = Math.min(256, H - top) - cut.top;
    if (cut.width < 1 || cut.height < 1) return null;
    return { input: await sharp(await tile(z, x, y)).removeAlpha().toColourspace('srgb').extract(cut).png().toBuffer(), left: Math.max(0, left), top: Math.max(0, top) };
  }))));
  const { data } = await sharp({ create: { width: W, height: H, channels: 3, background: '#aad3df' } }).composite(parts.filter(Boolean)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 3) [data[i], data[i + 1], data[i + 2]] = paint(data[i], data[i + 1], data[i + 2]);
  const at = ([lng, lat]) => { const [x, y] = world(lat, lng, z); return `${(x - ox).toFixed(1)} ${(y - oy).toFixed(1)}`; };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
    <radialGradient id="g"><stop offset="0" stop-color="#e9cf93" stop-opacity=".5"/><stop offset="1" stop-color="#e9cf93" stop-opacity="0"/></radialGradient>
    <linearGradient id="l"><stop offset="0" stop-color="#00204a" stop-opacity=".82"/><stop offset=".34" stop-color="#00204a" stop-opacity=".5"/><stop offset=".56" stop-color="#00204a" stop-opacity="0"/></linearGradient>
    <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset=".56" stop-color="#00204a" stop-opacity="0"/><stop offset="1" stop-color="#00204a" stop-opacity=".72"/></linearGradient></defs>
    ${mark(at)}<path fill="url(#l)" d="M0 0h${W}v${H}H0z"/><path fill="url(#b)" d="M0 0h${W}v${H}H0z"/></svg>`;
  await sharp(data, { raw: { width: W, height: H, channels: 3 } }).composite([{ input: Buffer.from(svg) }]).webp({ quality: 80, effort: 6 }).toFile(join(OUT, `${slug}.webp`));
  console.log(slug, 'zoom', z, Math.round((await stat(join(OUT, `${slug}.webp`))).size / 1024) + ' KB');
}

const pin = () => {
  const [x, y] = [W * PIN[0], H * PIN[1]];
  return `<circle cx="${x}" cy="${y}" r="120" fill="url(#g)"/><circle cx="${x}" cy="${y}" r="56" fill="none" stroke="#e9cf93" stroke-opacity=".55" stroke-width="2"/>
    <g transform="translate(${x} ${y})"><path d="M0 0C-6-13-23-25-23-42a23 23 0 1 1 46 0C23-25 6-13 0 0z" fill="#d4b572" stroke="#fff" stroke-width="3"/><path d="M-11-38 0-49 11-38" fill="none" stroke="#04244a" stroke-width="4.5"/></g>`;
};
const border = (slug) => (at) => {
  const d = rings(slug).map((r) => 'M' + r.map(at).join('L') + 'Z').join('');
  return `<path fill="#00183a" fill-opacity=".5" fill-rule="evenodd" d="M0 0h${W}v${H}H0z${d}"/><path d="${d}" fill="none" stroke="#e9cf93" stroke-opacity=".28" stroke-width="12"/><path d="${d}" fill="none" stroke="#e3c583" stroke-width="3" stroke-linejoin="round"/>`;
};

await mkdir(CACHE, { recursive: true });
await mkdir(OUT, { recursive: true });
const want = process.argv.slice(2);
const missing = async (slug) => (want.length ? want.includes(slug) : !(await stat(join(OUT, `${slug}.webp`)).catch(() => null)));
for (const c of LOCATIONS) if (await missing(c.slug)) await draw(c.slug, ZOOM[c.slug] || 14, [c.lat, c.lng], PIN, pin);
for (const r of REGIONS) if (await missing(r.slug)) {
  const [main] = rings(r.slug); // its largest piece, islands left out
  const box = [Math.min, Math.max].map((f) => [f(...main.map((p) => p[0])), f(...main.map((p) => p[1]))]);
  let z = 13;
  for (; z > 7; z--) {
    const [a, b] = [world(box[1][1], box[0][0], z), world(box[0][1], box[1][0], z)];
    if (b[0] - a[0] < W * 0.6 && b[1] - a[1] < H * 0.92) break;
  }
  await draw(r.slug, z, [(box[0][1] + box[1][1]) / 2, (box[0][0] + box[1][0]) / 2], [PIN[0], 0.47], border(r.slug));
}
