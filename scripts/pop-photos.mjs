// Makes our own drone and phone photos look their best (owner, December 29 2026: "color balanced and pop … just the images in the content sections").
//   node --no-warnings --import ./scripts/alias.mjs scripts/pop-photos.mjs
// Reads the home page's content photos (HOME_PHOTOS, data/homeBrief.js), measures each one and writes a filtered copy to public/images/color/, with the
// same file name. The originals are never changed. It only corrects light, color and sharpness; nothing in a picture is added, removed or redrawn:
//   white balance (from the near-gray pixels, so tile, lawns and brown shingles don't count as a cast), haze and dull whites, dark shadows opened,
//   local contrast, more color where it is weak (grays stay gray, so a roof keeps its real color), then sharpening. Small photos are enlarged to 1600px.
// After changing the look, raise POP_FOLDER's number (browsers keep a photo for 30 days).
import { mkdir, rename } from 'node:fs/promises';
import { basename } from 'node:path';
import sharp from 'sharp';
import { HOME_PHOTOS, POP_FOLDER } from '@/data/homeBrief';

const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

async function pop(name) {
  const src = `public/images/${name}.webp`;
  const { width } = await sharp(src).metadata();
  const W = Math.max(1600, Math.min(width, 1800));
  const base = sharp(src).resize({ width: W, kernel: 'lanczos3' }).removeAlpha();
  const { data, info } = await base.clone().raw().toBuffer({ resolveWithObject: true });
  const n = info.width * info.height;

  // Measure
  const ys = [];
  const gray = [0, 0, 0, 0];
  let sat = 0;
  let seen = 0;
  for (let i = 0; i < n; i += 17) {
    const [r, g, b] = [data[i * 3] / 255, data[i * 3 + 1] / 255, data[i * 3 + 2] / 255];
    const [hi, lo] = [Math.max(r, g, b), Math.min(r, g, b)];
    const y = luma(r, g, b);
    ys.push(y);
    sat += hi ? (hi - lo) / hi : 0;
    seen++;
    if (hi && (hi - lo) / hi < 0.2 && y > 0.25 && y < 0.92) { gray[0] += r; gray[1] += g; gray[2] += b; gray[3]++; }
  }
  ys.sort((a, b) => a - b);
  const at = (p) => ys[Math.floor(p * (ys.length - 1))];
  sat /= seen;
  const mean = (gray[0] + gray[1] + gray[2]) / 3;
  const gain = gray[3] > seen * 0.05 ? gray.slice(0, 3).map((c) => clamp(1 + (mean / c - 1) * 0.7, 0.92, 1.08)) : [1, 1, 1];
  const black = Math.min(at(0.004), 0.3) * 0.9;
  const white = Math.max(at(0.996), 0.8);
  const mid = clamp((at(0.5) - black) / (white - black), 0.12, 0.8);
  const gamma = clamp(1 + (Math.log(0.46) / Math.log(mid) - 1) * 0.5, 0.78, 1.12); // the middle tone moves halfway to 0.46
  const vib = clamp(0.62 + (0.34 - sat) * 0.7, 0.42, 0.8);

  // The picture blurred wide, for local contrast (the "clarity" slider): what differs from its surroundings gets stronger, the overall light stays
  const wide = await base.clone().greyscale().blur(info.width / 45).raw().toBuffer({ resolveWithObject: true });
  const ch = wide.info.channels;
  const out = Buffer.allocUnsafe(n * 3);
  const tone = (x) => {
    let v = clamp((x - black) / (white - black));
    v = v ** gamma;
    return v + 0.12 * (v * v * (3 - 2 * v) - v) ; // a light S-curve
  };
  for (let i = 0; i < n; i++) {
    let r = (data[i * 3] / 255) * gain[0];
    let g = (data[i * 3 + 1] / 255) * gain[1];
    let b = (data[i * 3 + 2] / 255) * gain[2];
    const y0 = Math.max(luma(r, g, b), 0.004);
    const around = wide.data[i * ch] / 255;
    let y1 = tone(y0);
    // open the shadows of dark areas, hold the bright ones, then local contrast
    y1 += 0.16 * (1 - around) ** 3 * y1 * (1 - y1) * 2;
    y1 = clamp(y1 + (y0 - around) * 0.3 * (1 - Math.abs(2 * y1 - 1) ** 2));
    const hi = Math.max(r, g, b);
    const lo = Math.min(r, g, b);
    const s = hi > 0 ? (hi - lo) / hi : 0;
    // sunlit clay tile, brick and lawns are bright in one channel already: brightening them more would wash the color out, so they are held back
    let k = y1 / y0;
    const held = clamp((s - 0.12) / 0.2);
    const m = hi * k;
    if (held && m > 0.7) k *= 1 - held + (held * (0.7 + 0.24 * (1 - Math.exp(-(m - 0.7) / 0.3)))) / m;
    y1 = y0 * k;
    r *= k; g *= k; b *= k;
    // vibrance: nothing for true grays, most for weak colors, little for strong ones
    const v = 1 + vib * clamp((s - 0.05) / 0.12) * (1 - s) ** 0.9;
    r = y1 + (r - y1) * v; g = y1 + (g - y1) * v; b = y1 + (b - y1) * v;
    // colors that would clip fade toward their own brightness instead of changing hue
    const top = Math.max(r, g, b);
    if (top > 1 && top > y1) { const t = (1 - y1) / (top - y1); r = y1 + (r - y1) * t; g = y1 + (g - y1) * t; b = y1 + (b - y1) * t; }
    out[i * 3] = clamp(r) * 255 + 0.5; out[i * 3 + 1] = clamp(g) * 255 + 0.5; out[i * 3 + 2] = clamp(b) * 255 + 0.5;
  }
  const file = `public${POP_FOLDER}${basename(name)}.webp`;
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } })
    .sharpen({ sigma: width < 1500 ? 1.1 : 0.9, m1: 0.4, m2: 1.7 })
    .webp({ quality: 82, effort: 5 })
    .toFile(`${file}.part`);
  await rename(`${file}.part`, file); // in one step: a page open meanwhile must never get half a photo
  return `${basename(name)}: cast ${gain.map((g) => g.toFixed(2)).join('/')}, middle ${mid.toFixed(2)} gamma ${gamma.toFixed(2)}, color +${Math.round(vib * 100)}%`;
}

await mkdir(`public${POP_FOLDER}`, { recursive: true });
for (const name of HOME_PHOTOS) console.log(await pop(name));
