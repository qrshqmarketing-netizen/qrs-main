'use client';

import { useEffect } from 'react';
import { usePathname } from '@/lib/sitePath';

// The Formed look's motion on every page but the ad landing pages (owner, December 11 2026, after formed.framer.media; styles in
// components/formed/Formed.css; mounted in app/layout.js while FORMED_THEME, starting again on each page change):
// (1) the small mono labels decode letter by letter as they come into view (each letter flickers through random characters and settles,
//     left to right); the label's own text is put back at the end, so search engines and screen readers always read the real words;
// (2) photos open like a curtain from the bottom while settling from a slight zoom (the service cards, the article pictures, the roofing
//     systems preview);
// (3) link cells, article cards and FAQ rows rise 80px on a soft spring, one after another.
// Only parts still below the fold at load are touched (nothing on the first screen hides), the marks are removed when the effect ends, and
// nothing runs for reduced motion, in print, or for search crawlers and speed tests. Headings keep their own masked reveal (MaskedHeadings).
const LABELS = '.st-label, .rmq-label, .pr-label, .check .eyebrow, .qh-where, .qh-kicker, .sv-label, .sv-eyebrow, .lc-kicker, .abr-kicker, .pd-label, .ab-label';
const CURTAINS = '.st-cat, .art-media, .st-preview, .sv-card-img, .lc-feat-img, .post-figure';
const RISES = [
  ['.st-links-grid', ':scope > li', 70],
  ['.art-grid', ':scope > *', 110],
  ['.faq-list', ':scope > .faq-item', 45],
  ['.sa-list', ':scope > .sa-region', 90],
  // sub pages: service cards, includes, location columns and roof types, About numbers and steps, the QRS way steps
  ['.sv-cards', ':scope > *', 90],
  ['.sv-grid', ':scope > li', 55],
  ['.lc-cols', ':scope > li', 90],
  ['.lc-features', ':scope > li', 90],
  ['.lc-cards', ':scope > li', 70],
  ['.abr-num-grid', ':scope > *', 70],
  ['.abr-steps', ':scope > *', 80],
  ['.qrs-way .steps', ':scope > *', 90],
  ['.post-faqs', ':scope > .post-faq', 45],
];
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/+[]';

function decode(el) {
  if (el.dataset.fmDecoded || el.children.length) return;
  el.dataset.fmDecoded = '1';
  const text = el.textContent;
  if (!text.trim()) return;
  const total = 24;
  let frame = 0;
  el.style.minWidth = `${el.getBoundingClientRect().width}px`;
  el.setAttribute('aria-label', text);
  // a timer puts the real words back even if the browser holds animation frames (a hidden tab)
  const restore = setTimeout(() => {
    frame = total;
    el.textContent = text;
    el.style.minWidth = '';
    el.removeAttribute('aria-label');
  }, 1400);
  const step = () => {
    if (frame >= total) return;
    frame += 1;
    const settled = Math.floor((frame / total) * text.length);
    let out = '';
    for (let i = 0; i < text.length; i += 1) {
      const c = text[i];
      out += i < settled || /\s|·/.test(c) ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (frame < total) requestAnimationFrame(step);
    else {
      clearTimeout(restore);
      el.textContent = text;
      el.style.minWidth = '';
      el.removeAttribute('aria-label');
    }
  };
  requestAnimationFrame(step);
}

export default function FormedMotion() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.startsWith('/admin') || !document.body.classList.contains('fm-site')) return undefined;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (/bot|crawl|spider|lighthouse|pagespeed|headless/i.test(navigator.userAgent)) return undefined;
    const main = document.querySelector('main:not(.lp)');
    if (!main) return undefined;
    const below = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92;
    const timers = new Set();
    const later = (fn, ms) => {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
    };

    // (1) labels: the hero's label decodes at once, the others when they reach the screen
    const labelIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          labelIo.unobserve(e.target);
          decode(e.target);
        }
      },
      { threshold: 0.6 }
    );
    main.querySelectorAll(LABELS).forEach((el) => labelIo.observe(el));

    // (2) photo curtains
    const curtains = [...main.querySelectorAll(CURTAINS)].filter(below);
    curtains.forEach((el) => el.setAttribute('data-fm-img', ''));
    const imgIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          imgIo.unobserve(e.target);
          const el = e.target;
          el.setAttribute('data-fm-img', 'in');
          later(() => el.removeAttribute('data-fm-img'), 1900);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );
    curtains.forEach((el) => imgIo.observe(el));

    // (3) rises, a group at a time
    const groups = [];
    RISES.forEach(([holderSel, itemSel, gap]) => {
      main.querySelectorAll(holderSel).forEach((holder) => {
        if (!below(holder)) return;
        const items = [...holder.querySelectorAll(itemSel)];
        if (!items.length || items.length > 24) return;
        items.forEach((it, i) => {
          it.setAttribute('data-fm-rise', '');
          it.style.setProperty('--fm-d', `${i * gap}ms`);
        });
        groups.push([holder, items]);
      });
    });
    const riseIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          riseIo.unobserve(e.target);
          const group = groups.find(([h]) => h === e.target);
          if (!group) continue;
          group[1].forEach((it) => it.setAttribute('data-fm-rise', 'in'));
          later(() => group[1].forEach((it) => {
            it.removeAttribute('data-fm-rise');
            it.style.removeProperty('--fm-d');
          }), 1400 + group[1].length * 110);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    groups.forEach(([h]) => riseIo.observe(h));

    return () => {
      labelIo.disconnect();
      imgIo.disconnect();
      riseIo.disconnect();
      timers.forEach(clearTimeout);
      main.querySelectorAll('[data-fm-img],[data-fm-rise]').forEach((el) => {
        el.removeAttribute('data-fm-img');
        el.removeAttribute('data-fm-rise');
      });
    };
  }, [pathname]);
  return null;
}
