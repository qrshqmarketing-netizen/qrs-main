// Color balance for the sub-page hero photos (owner, December 23 2026): reads every hero photo on the site, measures it and writes data/heroGrades.js.
//   node scripts/hero-grades.mjs [https://qualityroofingspecialists.com or http://localhost:3000]
// Run it after a page gets a new hero photo; a photo that isn't listed gets DEFAULT_GRADE. The photo files are never changed: the grade is a CSS filter
// (brightness, contrast, saturation) plus a tint that takes out a color cast (components/ui/heroGrade.js). For each photo:
//   cast: from its near-gray pixels only (concrete, membrane, metal), so tile, lawns and brown shingles don't count as a cast; 65% corrected, 7% at most
//   brightness: the middle tone moves part of the way to 0.42; contrast: more for a flat photo; saturation: more for a pale one
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const SITE = (process.argv[2] || 'https://qualityroofingspecialists.com').replace(/\/$/, '');
const get = async (url) => (await fetch(url, { signal: AbortSignal.timeout(20000) })).text();
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const inBatches = async (list, size, fn) => {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(...(await Promise.all(list.slice(i, i + size).map(fn))));
  return out;
};

const pages = [...(await get(`${SITE}/sitemap.xml`)).matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]).pathname);
const heroes = await inBatches(pages, 8, async (path) => {
  const html = await get(SITE + path);
  const img = html.match(/qh-hero-bg">\s*<img([^>]+)/)?.[1] || html.match(/<img([^>]*pd-hero-img[^>]*)/)?.[1];
  const src = img?.match(/ src="([^"]+)/)?.[1].replaceAll('&amp;', '&');
  return src && (new URL(src, SITE).searchParams.get('url') || src);
});
const photos = [...new Set(heroes.filter((s) => s?.startsWith('/images/') && !s.includes('home-hero')))].sort();

const measure = async (src) => {
  const { data } = await sharp(await readFile(`public${src}`)).resize(320).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const luma = [];
  const gray = [0, 0, 0, 0];
  let color = 0;
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i] / 255, data[i + 1] / 255, data[i + 2] / 255];
    const [hi, lo] = [Math.max(r, g, b), Math.min(r, g, b)];
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    luma.push(y);
    const sat = hi ? (hi - lo) / hi : 0;
    color += sat;
    if (sat < 0.2 && y > 0.25 && y < 0.92) { gray[0] += r; gray[1] += g; gray[2] += b; gray[3] += 1; }
  }
  luma.sort((a, b) => a - b);
  const at = (p) => luma[Math.floor(p * (luma.length - 1))];
  const n = luma.length;
  // Gains that would make the grays neutral, softened, then scaled so none is above 1 (the tint is multiplied over the photo; brightness gives it back)
  const mean = (gray[0] + gray[1] + gray[2]) / 3;
  let gain = gray[3] > n * 0.05 ? gray.slice(0, 3).map((c) => clamp(1 + (mean / c - 1) * 0.65, 0.93, 1.07)) : [1, 1, 1];
  const top = Math.max(...gain);
  gain = gain.map((g) => g / top);
  const bright = clamp(1 + (0.42 / Math.max(at(0.5), 0.05) - 1) * 0.45, 0.9, 1.22) * top;
  const contrast = clamp(1 + (0.86 - (at(0.98) - at(0.02))) * 0.5 + 0.03, 1.05, 1.18);
  const saturate = clamp(1.14 + (0.3 - color / n) * 0.7, 1.1, 1.3);
  // White roofs keep their detail: after the contrast the brightest 2% stay just under white
  const b = Math.min(bright, Math.max((0.485 / contrast + 0.5) / at(0.98), 0.92));
  return [+b.toFixed(2), +contrast.toFixed(2), +saturate.toFixed(2), `#${gain.map((g) => Math.round(g * 255).toString(16).padStart(2, '0')).join('')}`];
};

const rows = await inBatches(photos, 8, async (src) => [src.replace('/images/', ''), await measure(src)]);
await writeFile('data/heroGrades.js', `// Written by scripts/hero-grades.mjs; don't edit by hand. Photo (under /images/): [brightness, contrast, saturation, tint against a color cast]
export const DEFAULT_GRADE = [1, 1.06, 1.15, '#ffffff'];
export const HERO_GRADES = {
${rows.map(([k, v]) => `  '${k}': ${JSON.stringify(v).replaceAll('"', "'").replaceAll(',', ', ')},`).join('\n')}
};
`);
console.log(`${photos.length} hero photos graded`);
