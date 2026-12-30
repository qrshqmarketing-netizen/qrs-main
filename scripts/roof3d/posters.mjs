// Draws the still pictures of the 3D scenes on /residential-roofing/, /commercial-roofing/, /roof-repair/, /roof-replacement/ and /roof-inspection/ (components/roof3d/) with Chrome and saves them as WebP in
// public/images/roof3d/: `<name>.webp` for desktop, `<name>-s.webp` in the phone shape. Run it again after changing a scene:
//   node scripts/roof3d/posters.mjs            all pictures
//   node scripts/roof3d/posters.mjs signs answers only these scenes
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..'); const OUT = join(ROOT, 'public/images/roof3d');
const PAPERS = (await import(join(ROOT, 'data/pages/commercialSections.js'))).COMMERCIAL_SECTIONS.papers; const four = [0, 1, 2, 3]; const plan = (material) => ({ on: [], material, last: '' });
const COLORS = (await import(join(ROOT, 'data/roofColors.js'))).ROOF_COLORS;
const TILES = (await import(join(ROOT, 'data/tileLooks.js'))).TILES;
const SCENES = {
  planner: { sizes: [[1120, 800], [780, 661]], states: [['planner-shingle', plan('')], ['planner-tile', plan('Tile')]] },
  samples: { sizes: [[640, 615]], fresh: true, states: ['shingle', 'tile', 'flat'].flatMap((kind) => four.map((row) => [`samples-${kind}-${row}`, { kind, row }])) },
  signs: { sizes: [[980, 754], [780, 629]], states: four.map((i) => [`signs-${i}`, i]) },
  buildings: { sizes: [[1120, 800], [780, 650]], states: ['office', 'retail', 'center', 'warehouse', 'industrial', 'church', 'shop'].map((id) => [`buildings-${id}`, id]) },
  leaks: { sizes: [[1360, 663], [780, 678]], states: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [`leaks-${i}`, i]) },
  phases: { sizes: [[1000, 690], [780, 624]], states: [0, 1, 2, 3, 4].map((i) => [`phases-${i}`, i]) },
  papers: { sizes: [[640, 525]], fresh: true, states: PAPERS.items.map(({ kind, title, lines }) => [`papers-${kind}`, { kind, title, lines }]) },
  partner: { sizes: [[1120, 800], [780, 650]], states: [['partner', 0]] },
  tracer: { sizes: [[1120, 800], [780, 684]], states: [...['middle', 'chimney', 'skylight', 'light', 'wall', 'flat'].map((id) => [`tracer-${id}`, { id, when: '' }]), ['tracer-dry', { id: 'middle', when: 'dry' }]] },
  joint: { sizes: [[900, 666]], fresh: true, states: ['open', 'covered', 'rebuilt'].map((m) => [`joint-${m}`, m]) },
  urgency: { sizes: [[760, 655]], fresh: true, states: ['now', 'visit', 'other'].map((m) => [`urgency-${m}`, m]) },
  fixes: { sizes: [[760, 613]], fresh: true, states: ['shingle', 'tile', 'flat'].flatMap((kind) => four.map((row) => [`fixes-${kind}-${row}`, { kind, row }])) },
  homeleaks: { sizes: [[1360, 663], [780, 678]], states: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [`homeleaks-${i}`, i]) },
  verdict: { sizes: [[900, 634]], states: [['verdict-open', { picks: [null, null, null] }], ['verdict-0', { picks: [0, 0, 0] }], ['verdict-1', { picks: [1, 0, 1] }], ['verdict-2', { picks: [1, 1, 1] }]] },
  builder: { sizes: [[900, 726]], states: [['shingle', 4], ['tile', 5], ['relay', 5], ['flat', 4]].flatMap(([want, n]) => Array.from({ length: n }, (_, open) => [`builder-${want}-${open}`, { want, open }])) },
  tearoff: { sizes: [[900, 720]], states: [['tearoff', 0]] },
  homes: { sizes: [[720, 590]], fresh: true, states: ['shingle', 'tile', 'relay', 'flat'].map((k) => [`homes-${k}`, k]) },
  days: { sizes: [[1400, 609], [780, 629]], states: four.map((i) => [`days-${i}`, i]) },
  place: { sizes: [[720, 590]], fresh: true, states: ['frame', 'match', 'exposure'].map((k) => [`place-${k}`, k]) },
  price: { sizes: [[900, 474]], states: [0, 1, 2, 3, 4, 5].map((i) => [`price-${i}`, i]) },
  scan: { sizes: [[900, 740], [780, 676]], states: [['scan', 0]] },
  checks: { sizes: [[960, 720]], fresh: true, states: ['shingle', 'tile', 'flat'].flatMap((kind) => four.map((row) => [`checks-${kind}-${row}`, { kind, row }])) },
  visit: { sizes: [[1120, 800], [780, 676]], states: four.map((i) => [`visit-${i}`, i]) },
  tarp: { sizes: [[900, 740], [780, 676]], states: [['tarp', 0]] },
  firsthour: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2, 3, 4].map((i) => [`firsthour-${i}`, i]) },
  rescue: { sizes: [[1120, 800], [780, 676]], states: four.map((i) => [`rescue-${i}`, i]) },
  community: { sizes: [[900, 740], [780, 676]], states: [['community', 0]] },
  collection: { sizes: [[1400, 718], [780, 676]], states: [0, 1, 2, 3, 4].map((i) => [`collection-${i}`, i]) },
  board: { sizes: [[1120, 903], [780, 676]], states: four.map((i) => [`board-${i}`, i]) },
  fan: { sizes: [[900, 740], [780, 676]], states: [['fan', COLORS.map(({ name, hex }) => ({ name, hex }))]] },
  coolstreet: { sizes: [[900, 740], [780, 676]], states: [['coolstreet', 0]] },
  coolhow: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2].map((i) => [`coolhow-${i}`, i]) },
  coolgrain: { sizes: [[1120, 800], [780, 676]], states: COLORS.map(({ id, hex }) => [`coolgrain-${id}`, { hex }]) },
  coolpermit: { sizes: [[1480, 760], [780, 676]], states: [0, 1, 2].map((i) => [`coolpermit-${i}`, i]) },
  cropen: { sizes: [[900, 740], [780, 676]], states: [['cropen', 0]] },
  crjob: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2, 3].map((i) => [`crjob-${i}`, i]) },
  crverdict: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2].map((i) => [`crverdict-${i}`, i]) },
  craround: { sizes: [[1480, 760], [780, 676]], states: [0, 1, 2].map((i) => [`craround-${i}`, i]) },
  studio: { sizes: [[1480, 760], [780, 676]], states: COLORS.map(({ id, hex }) => [`studio-${id}`, { hex, light: 'noon' }]) },
  system: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2, 3, 4].map((i) => [`system-${i}`, i]) },
  jobs: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2, 3, 4].map((i) => [`jobs-${i}`, i]) },
  tilelift: { sizes: [[900, 740], [780, 676]], states: [['tilelift', 0]] },
  villa: { sizes: [[1480, 760], [780, 676]], states: TILES.flatMap(({ id, colors }) => colors.map((c) => [`villa-${id}-${c.id}`, { kind: id, hex: c.hex }])) },
  tilesystem: { sizes: [[1120, 800], [780, 676]], states: four.map((i) => [`tilesystem-${i}`, i]) },
  tilejobs: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2, 3, 4].map((i) => [`tilejobs-${i}`, i]) },
  flatflow: { sizes: [[900, 740], [780, 676]], states: [['flatflow', 0]] },
  flatplaces: { sizes: [[1480, 760], [780, 676]], states: [0, 1, 2, 3, 4].flatMap((place) => [[`flatplaces-${place}`, { place, rain: true }], [`flatplaces-${place}-dry`, { place, rain: false }]]) },
  flatsystem: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2, 3, 4].map((i) => [`flatsystem-${i}`, i]) },
  flatjobs: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2, 3, 4, 5].map((i) => [`flatjobs-${i}`, i]) },
  torchroll: { sizes: [[900, 740], [780, 676]], states: [['torchroll', 0]] },
  torchjob: { sizes: [[1120, 800], [780, 676]], states: four.map((i) => [`torchjob-${i}`, i]) },
  torchspots: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2].map((i) => [`torchspots-${i}`, i]) },
  torchcap: { sizes: [[1120, 800], [780, 676]], states: [0, 1].map((i) => [`torchcap-${i}`, i]) },
  careyear: { sizes: [[900, 740], [780, 676]], states: [['careyear', 0]] },
  carewear: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2].map((i) => [`carewear-${i}`, i]) },
  carehome: { sizes: [[1480, 620], [780, 520]], states: [0, 1, 2].map((i) => [`carehome-${i}`, i]) },
  carevisit: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2, 3, 4, 5, 6].map((i) => [`carevisit-${i}`, i]) },
  relayswap: { sizes: [[900, 740], [780, 676]], states: [['relayswap', 0]] },
  relaychoice: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2].map((i) => [`relaychoice-${i}`, i]) },
  relayjob: { sizes: [[1480, 760], [780, 676]], states: [0.09, 0.34, 0.6, 1].map((at, i) => [`relayjob-${i}`, at]) },
  relaymatch: { sizes: [[1120, 800], [780, 676]], states: ['street', 'back'].map((side) => [`relaymatch-${side}`, side]) },
  tplift: { sizes: [[1120, 800], [780, 684]], states: ['fine', 'few', 'many'].flatMap((see) => ['dry', 'leak', 'back'].map((inside) => [`tplift-${see}-${inside}`, { see, inside }])) },
  tpleaks: { sizes: [[1120, 800], [780, 676]], states: [0, 1, 2, 3, 4, 5].map((i) => [`tpleaks-${i}`, i]) },
  tpfoot: { sizes: [[1120, 800], [780, 676]], states: ['middle', 'overlap'].map((id) => [`tpfoot-${id}`, id]) },
  tpshape: { sizes: [[1480, 700], [780, 640]], states: ['barrel', 's', 'flat'].map((id) => [`tpshape-${id}`, id]) },
  tpedge: { sizes: [[900, 620]], states: [['tpedge', 0]] },
  tpsteps: { sizes: [[1120, 800], [780, 676]], states: four.map((i) => [`tpsteps-${i}`, i]) },
  tpjoin: { sizes: [[1120, 800], [780, 676]], states: [['tpjoin', 0]] },
  tpsizes: { sizes: [[1480, 620], [780, 600]], states: four.map((i) => [`tpsizes-${i}`, i]) },
  answers: { sizes: [[1120, 723], [780, 650]], states: four.map((i) => [`answers-${i}`, i]) },
};
const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SCENES);
const jobs = want.map((name) => ({ name, ...SCENES[name] }));

const page = `<!doctype html><style>canvas{position:absolute;left:0;top:0}</style><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script><script type="module">
const { stage } = await import('/components/roof3d/stage.js'); const jobs = ${JSON.stringify(jobs)};
const send = async (c, name, q = 0.8) => { const b = await new Promise((r) => c.toBlob(r, 'image/webp', q)); await fetch('/save/' + name, { method: 'POST', body: b }); };
try { for (const j of jobs) { const make = (await import('/components/roof3d/' + j.name + '.js')).default;
  for (const [k, [w, h]] of j.sizes.entries()) { let c, s, drawn; const open = async (state) => { c = document.createElement('canvas'); c.style.width = w + 'px'; c.style.height = h + 'px'; document.body.append(c); s = await stage().add(c, make, { still: true, state, after: () => drawn?.() }); };
    for (const [name, state] of j.states) { if (!s || j.fresh) { s?.remove(); c?.remove(); await open(state); s.show(true); } const once = new Promise((r) => { drawn = r; }); s.set(state); await once; await send(c, name + (k ? '-s' : ''), j.quality); }
    await fetch('/log/' + j.name + (k ? ' phone' : ' desktop')); const keep = s; s = null; setTimeout(() => keep.remove(), 0); c.remove(); } } } catch (e) { await fetch('/log/' + encodeURIComponent(e.stack)); }
await fetch('/done');</script>`;
const TYPE = { '.js': 'text/javascript', '.webp': 'image/webp' }; let chrome;
const server = http.createServer((q, s) => {
  const path = decodeURIComponent(q.url.split('?')[0]);
  if (path === '/') { s.setHeader('content-type', 'text/html'); s.end(page); return; }
  if (path.startsWith('/log/')) { console.log(path.slice(5)); s.end(); return; }
  if (path === '/done') { s.end(); chrome.kill(); server.close(); return; }
  if (path.startsWith('/save/') && /^[a-z0-9-]+$/.test(path.slice(6))) { const b = []; q.on('data', (d) => b.push(d)); q.on('end', () => { writeFileSync(join(OUT, `${path.slice(6)}.webp`), Buffer.concat(b)); s.end(); }); return; }
  const base = join(ROOT, path); const f = [join(ROOT, 'public', path), base, `${base}.js`].find((x) => existsSync(x) && statSync(x).isFile());
  if (!f || !/^\/(components\/roof3d|node_modules\/three|images\/roof3d)\//.test(path)) { s.writeHead(404); s.end(); return; }
  s.setHeader('content-type', TYPE[extname(f)] ?? 'application/octet-stream'); s.end(readFileSync(f));
}).listen(0, '127.0.0.1', () => {
  const dir = mkdtempSync(join(tmpdir(), 'posters-'));
  chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--user-data-dir=${dir}`, '--window-size=1500,900', '--no-first-run', '--ignore-gpu-blocklist', `http://127.0.0.1:${server.address().port}/`], { stdio: 'ignore' });
  chrome.on('exit', () => { server.close(); setTimeout(() => rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }), 300); });
});
