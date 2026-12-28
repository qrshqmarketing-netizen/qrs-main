'use client';

import { useEffect, useRef } from 'react';

// The liquid glass of the menu bar (owner, December 28 2026: "not frosted, actually liquified"). Once the page scrolls, the page behind the bar is bent, not
// blurred: a thick bead of glass along the bottom edge that turns the picture over like a lens and splits its colors a little, and soft waves across the bar
// that run with the scroll and settle when it stops. It is an SVG displacement filter used as a backdrop-filter, which only Chromium browsers (Chrome, Edge,
// Samsung, Opera) can do; Safari and Firefox get the same clear glass and rims without the bending (Header.css, "Liquid glass").
// It also watches what is behind the bar and tells the header (data-tone) whether the words on it should be white or navy.
const WAVE = 480; // the waves repeat every so many px, so they can run forever
const BEAD = 34; // the height of the lens along the bottom edge
const LENS = 80; // the furthest it bends, px
const REST = 12; // the waves at rest and at full speed, px
const RUSH = 46;

const canvas = (w, h, paint) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  const px = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [dx, dy] = paint(x + 0.5, y + 0.5);
    const i = (y * w + x) * 4;
    px.data[i] = 127.5 + dx * 127.5;
    px.data[i + 1] = 127.5 + dy * 127.5;
    px.data[i + 2] = 128;
    px.data[i + 3] = 255;
  }
  g.putImageData(px, 0, 0);
  return c;
};

// How far light entering a rounded glass edge lands from where it went in (Snell's law, glass 1.5), 0..1 by distance from the edge
const BEND = (() => {
  const raw = Array.from({ length: 65 }, (_, i) => {
    const t = Math.max(0.004, i / 64);
    const h = (1 - (1 - t) ** 4) ** 0.25;
    const slope = (1 - t) ** 3 / (1 - (1 - t) ** 4) ** 0.75;
    const a = Math.atan(slope);
    return Math.tan(a - Math.asin(Math.sin(a) / 1.5)) * (h + 0.6);
  });
  const top = Math.max(...raw);
  return (t) => (t >= 1 ? 0 : raw[Math.round(t * 64)] / top);
})();

const lensMap = (h) => canvas(8, h, (x, y) => [0, -BEND((h - y) / BEAD)]).toDataURL();
const waveMap = (w, h) => {
  const k = (2 * Math.PI) / WAVE;
  const one = canvas(WAVE, h, (x, y) => {
    const calm = Math.min(1, y / 26) * Math.min(1, (h - y) / 26); // never pulls in from outside the bar
    return [
      calm * (0.55 * Math.sin(k * 2 * x + y * 0.09) + 0.35 * Math.sin(k * 5 * x - y * 0.13 + 1.7)),
      calm * (0.6 * Math.sin(k * 3 * x + 0.8 + y * 0.05) + 0.3 * Math.sin(k * 7 * x + 2.1)),
    ];
  });
  const c = document.createElement('canvas');
  c.width = w + WAVE;
  c.height = h;
  const g = c.getContext('2d');
  for (let x = 0; x < c.width; x += WAVE) g.drawImage(one, x, 0);
  return c.toDataURL();
};

const id = (m) => m.replace(/\D/g, '');
const channel = (n, on) => `<feDisplacementMap in="liquid" in2="lens" scale="${LENS * n}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix values="${on}" result="${id(on)}"/>`;
const RED = '1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0';
const GREEN = '0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0';
const BLUE = '0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0';
// The page, barely softened, is pushed by the waves, then bent by the bead: red a little further than green, green than blue
const FILTER = `<svg width="0" height="0" focusable="false"><filter id="hd-liquid" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feImage class="lg-wave" x="0" y="0" preserveAspectRatio="none" result="wave"/><feImage class="lg-lens" x="0" y="0" preserveAspectRatio="none" result="lens"/>
<feGaussianBlur in="SourceGraphic" stdDeviation="1.1" result="page"/>
<feDisplacementMap class="lg-push" in="page" in2="wave" scale="${REST}" xChannelSelector="R" yChannelSelector="G" result="moved"/>
<feMerge result="liquid"><feMergeNode in="page"/><feMergeNode in="moved"/></feMerge>
${channel(2, RED)}${channel(1.86, GREEN)}${channel(1.72, BLUE)}
<feBlend in="${id(RED)}" in2="${id(GREEN)}" mode="screen" result="rg"/><feBlend in="rg" in2="${id(BLUE)}" mode="screen"/></filter></svg>`;

/* ---- What is behind the bar: how bright, 0..1 ---- */
const known = new WeakMap();
let probe;
const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const ofPicture = (el) => {
  const src = el.currentSrc || el.src;
  if (known.get(el)?.src === src) return known.get(el).l;
  if (!el.complete || !el.naturalWidth) return null;
  let l = null;
  try {
    probe ||= Object.assign(document.createElement('canvas'), { width: 6, height: 6 }).getContext('2d', { willReadFrequently: true });
    probe.clearRect(0, 0, 6, 6);
    probe.drawImage(el, 0, 0, 6, 6);
    const d = probe.getImageData(0, 0, 6, 6).data;
    if (d[3] > 200) {
      l = 0;
      for (let i = 0; i < d.length; i += 4) l += lum(d[i], d[i + 1], d[i + 2]) / 36;
    }
  } catch { /* a picture from another site: go by the color under it */ }
  known.set(el, { src, l });
  return l;
};
// A CSS color's brightness; null when it is see-through
const light = (css) => {
  const c = css.match(/[\d.]+/g)?.map(Number);
  if (!c || c.length < 3 || (c[3] ?? 1) < 0.6) return null;
  const k = css.startsWith('rgb') ? 1 : 255; // color(srgb …) counts from 0 to 1
  return lum(c[0] * k, c[1] * k, c[2] * k);
};
const whiteWords = (section) => {
  const words = section?.querySelector('h1,h2,h3');
  return Boolean(words) && light(getComputedStyle(words).color) > 0.75;
};
const behind = (x, y) => {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest('.site-header')) continue;
    if (getComputedStyle(el).position === 'fixed') continue;
    if (el.closest('.hf-film,.pd-hero')) return 0.1; // the heroes carry white words
    if (el.tagName === 'IMG') {
      if (whiteWords(el.closest('section'))) return 0.12; // a photo that carries white words is shaded dark
      const l = ofPicture(el);
      if (l !== null) return l;
    }
    const l = light(getComputedStyle(el).backgroundColor);
    if (l !== null) return l;
    if (el.tagName === 'SECTION' && whiteWords(el)) return 0.12; // its dark background is a layer of its own
  }
  return document.documentElement.dataset.theme === 'dark' ? 0.1 : 1;
};

export default function LiquidGlass({ on }) {
  const glass = useRef(null);
  const live = useRef(on);
  const wake = useRef(null);

  useEffect(() => {
    live.current = on;
    if (on) wake.current?.();
  }, [on]);

  useEffect(() => {
    const el = glass.current;
    const header = el.closest('.site-header');
    const $ = (part) => el.querySelector(part);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bends = navigator.userAgentData?.brands?.some((b) => b.brand === 'Chromium') && CSS.supports('backdrop-filter', 'url(#a)');
    let frame = 0;
    let rush = 0;
    let last = window.scrollY;
    let seen = 0;
    let tone = null;

    const fit = () => {
      const w = Math.ceil(el.offsetWidth);
      const h = Math.ceil(el.offsetHeight);
      if (!w || !h) return;
      const set = (n, attrs) => Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
      set($('filter'), { x: 0, y: 0, width: w, height: h });
      set($('.lg-lens'), { width: w, height: h, href: lensMap(h) });
      set($('.lg-wave'), { width: w + WAVE, height: h, href: waveMap(w, h) });
      header.dataset.liquid = '';
    };

    const look = () => {
      const w = window.innerWidth;
      const y = header.offsetHeight * 0.6;
      const l = [0.1, 0.34, 0.62, 0.9].reduce((s, f) => s + behind(w * f, y), 0) / 4;
      const next = tone === 'light' ? (l < 0.44 ? 'dark' : 'light') : (l > 0.54 ? 'light' : 'dark');
      if (next !== tone) header.dataset.tone = tone = next;
    };

    const tick = (now) => {
      frame = 0;
      const y = window.scrollY;
      const speed = Math.abs(y - last);
      last = y;
      if (now - seen > 90 || !speed) { seen = now; look(); }
      if (bends && !still) {
        rush = Math.max(rush * 0.93, Math.min(1, speed / 55));
        $('.lg-push').setAttribute('scale', (REST + rush * RUSH).toFixed(1));
        $('.lg-wave').setAttribute('x', (-((((y * 0.4) % WAVE) + WAVE) % WAVE)).toFixed(1));
      }
      if (live.current && (speed || rush > 0.012)) frame = requestAnimationFrame(tick);
    };
    const go = () => { if (live.current && !frame) frame = requestAnimationFrame(tick); };
    wake.current = () => { rush = 1; last = window.scrollY; go(); }; // it pours in when the page starts to scroll

    if (bends) {
      el.innerHTML = FILTER;
      fit();
    }
    const size = bends && new ResizeObserver(fit);
    if (size) size.observe(el);
    const calm = setInterval(() => { if (live.current && !frame && !document.hidden) look(); }, 1200); // sliders and tabs change what is behind a bar that stands still
    window.addEventListener('scroll', go, { passive: true });
    if (live.current) wake.current();
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(calm);
      if (size) size.disconnect();
      window.removeEventListener('scroll', go);
    };
  }, []);

  return <div className="hd-glass" ref={glass} aria-hidden="true" />;
}
