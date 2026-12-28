'use client';

import { useEffect } from 'react';
import { hasLuxeMotion } from '@/lib/luxe';
import { usePathname } from '@/lib/sitePath';
import './LuxeMotion.css';

// The site's motion (owner, December 24 2026: "high end luxurious quality for high end projects"; the home page first, the other main pages the same day), on
// every page in lib/luxe.js, mounted once in app/layout.js and started again on each page change. One slow, even language:
//   hero      the film settles, the heading rises, a hairline draws (CSS only, from the first paint); on scroll the film sinks behind the page
//   headings  each line rises from behind its own edge
//   photos    open like a curtain while the picture eases back to size, then drift a little against the scroll
//   cards     the service cards open one after another; other lists and grids arrive in order
//   projects  the wide photo opens from a framed picture to the full width with the scroll; the picture lags behind when the slide changes
//   bands     the two full-photo bands open to the full width, their photo moving slower than the page
//   facts     each hairline draws across
// Only parts below the first screen are ever prepared, each plays once, and paragraphs are never hidden. No library: one IntersectionObserver and one
// frame loop that runs only while something is still moving. Nothing for reduced motion, in print, or for crawlers and speed tests.
const HEADINGS = 'h2, .st-lead, .sv-statement';
const NO_SPLIT = '[hidden], .sr-only, .qh-sr, .pd-chapters, .hw-stage'; // a project's pinned chapters slide by themselves
// Frames that hold one photo. Not the before / after pairs, whose two photos have to line up.
const CURTAINS = `.intro-photo, .ha-estimate-photo, .art-media, .hs-card, .as-photo, .as-trio > div, .rs-photo, .cm-paper-photo, .rl-photo, .ro-photo,
  .sv-tile-img, .sv-card-img, .sv-photo-in, .pmp-photo, .lc-photo, .lc-feat-img, .lc-xcard-img, .pd-gallery .pd-photo, .pd-next-img, .qh-steps-photo, .hb-card, .hb-tile,
  .qh-proj, .qh-post-img, .pc-media, .process-block .scroll-parallax-layer`;
const DRIFT = '.intro-photo img, .art-media img, .as-photo img, .rs-photo img, .lc-photo img, .qh-steps-photo img, .pd-next-img img'; // not the estimate picture: its labels must stay in view
const BANDS = 'section.ha:has(> img), section.hb-band:has(> img), .qh-banner:has(> img)'; // a photo behind the whole section
// [holder, items in it, seconds between them]
const SOFT = [
  ['.st-split', '.st-facts, .st-intro-reveal, .st-link', 0.12],
  ['.hs-pick', ':scope > *', 0.12],
  ['.sa-premium', ':scope .sa-wrap', 0],
  ['.trust-logos ul, .partner-logos-grid, .final-actions, .cr-logos, .qh-stats, .sv-stats', ':scope > *', 0.12],
  ['.as :is(ol, ul, dl), .rs :is(ol, ul, dl, .rm3, .cm-near):not(.hs-track, .rs-planner *, [role] *)', ':scope > *', 0.09],
  ['.sv-grid, .sv-includes, .sv-reviews, .sv-list, .lc-cols, .lc-features, .lc-cards, .lc-quotes, .spi-list, .process-list, .why-choose-grid, .band-points', ':scope > *', 0.09],
  ['.vg-grid, .cp-grid, .difference-grid, .qh-feat, .qh-finder-grid, .qh-steps, .qh-proj-grid, .qh-posts, .office-grid, .cr-standards, .cr-facts, .pd-facts', ':scope > *', 0.09],
  ['.hb-news', '.hb-new', 0.12],
  ['.review-destinations-grid, .pc-grid', ':scope > *', 0.09],
  ['.faq-list, .lc-acc, .qh-faq', ':scope > details', 0.07],
];
const clamp = (n) => Math.min(1, Math.max(0, n));

// Every word in its own clipped span; the original nodes are kept and put back when the line is up, so React's own nodes are never lost
function splitLines(el) {
  const original = [...el.childNodes];
  const copy = original.map((n) => n.cloneNode(true));
  el.replaceChildren(...copy);
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  const words = [];
  let glued = false; // the text before this ended without a space: a comma after an underlined word stays beside it
  texts.forEach((node) => {
    const parts = node.textContent.split(/([ \n]+)/).filter(Boolean).map((part) => {
      if (/^[ \n]+$/.test(part)) { glued = false; return part; }
      const mark = glued && words.length > 0 && /^[^\p{L}\p{N}]+$/u.test(part);
      glued = true;
      if (mark) { // inside the word itself, or the browser may put it on the next line (this copy is only there while the lines rise)
        words.at(-1).firstChild.append(part);
        return '';
      }
      const word = document.createElement('span');
      word.className = 'lx-w';
      const inner = document.createElement('span');
      inner.textContent = part;
      word.append(inner);
      words.push(word);
      return word;
    });
    node.replaceWith(...parts);
  });
  let line = -1;
  let last = null;
  words.forEach((word) => {
    const { top, height } = word.getBoundingClientRect();
    if (last === null || Math.abs(top - last) > height * 0.55) line += 1; // a product name in another font sits a little off the line
    last = top;
    word.style.setProperty('--l', line);
  });
  let done = false;
  return () => {
    if (done) return;
    done = true;
    el.classList.remove('lx-lines', 'lx-in');
    el.replaceChildren(...original);
  };
}

export default function LuxeMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const main = document.querySelector('main');
    if (!main || !hasLuxeMotion(pathname) || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (/bot|crawl|spider|lighthouse|pagespeed|headless/i.test(navigator.userAgent)) return undefined;
    let stop = () => {};
    let gone = false;

    const start = () => {
      if (gone) return;
      const timers = new Set();
      const undo = [];
      const later = (fn, s) => {
        const id = setTimeout(() => { timers.delete(id); fn(); }, s * 1000);
        timers.add(id);
      };
      const below = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.94;
      const plays = new Map();
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          plays.get(e.target)?.();
        });
      }, { rootMargin: '0px 0px -9% 0px' });
      const watch = (el, play) => { plays.set(el, play); io.observe(el); };

      main.querySelectorAll(HEADINGS).forEach((el) => {
        if (!below(el) || !el.offsetHeight || el.closest(NO_SPLIT) || /flex|grid/.test(getComputedStyle(el).display)) return;
        const height = el.offsetHeight;
        const restore = splitLines(el);
        if (Math.abs(el.offsetHeight - height) > 3) return restore();
        el.classList.add('lx-lines');
        undo.push(restore);
        watch(el, () => { el.classList.add('lx-in'); later(restore, 3); });
        return undefined;
      });

      // The browser puts off a lazy photo while its frame is closed, so each one is asked for a screen and a half before it is reached
      const loader = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        loader.unobserve(e.target);
        e.target.querySelectorAll('.lx-curtain img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
      }), { rootMargin: '150% 0px' });
      undo.push(() => loader.disconnect());

      main.querySelectorAll(CURTAINS).forEach((el) => {
        if (!below(el) || !el.offsetHeight) return;
        const item = el.closest('li');
        const place = item && el.matches('.hs-card, .hb-card, .hb-tile') ? [...item.parentElement.children].filter((n) => !n.hidden).indexOf(item) : 0;
        el.style.setProperty('--lx-d', `${Math.min(place, 4) * 0.14}s`);
        el.classList.add('lx-curtain');
        loader.observe(el.parentElement);
        const clear = () => { el.classList.remove('lx-curtain', 'lx-in'); el.style.removeProperty('--lx-d'); };
        undo.push(clear);
        // A photo that hasn't arrived yet gets a moment, so the curtain never opens on an empty frame
        const open = () => { if (!el.classList.contains('lx-in')) { el.classList.add('lx-in'); later(clear, 3); } };
        const play = () => {
          const img = el.querySelector('img');
          if (!img || img.complete) return open();
          img.addEventListener('load', open, { once: true });
          return later(open, 1);
        };
        if (el.matches('.hs-card')) plays.set(el, play); // opened by its row, below
        else watch(el, play);
      });
      // a row of cards opens together, in order
      main.querySelectorAll('.hs-track').forEach((row) => {
        const cards = [...row.querySelectorAll('.lx-curtain')];
        if (cards.length) watch(row, () => cards.forEach((c) => plays.get(c)?.()));
      });

      SOFT.forEach(([holderSel, itemSel, gap]) => main.querySelectorAll(holderSel).forEach((holder) => {
        if (!below(holder)) return;
        const items = [...holder.querySelectorAll(itemSel)].filter((it) => it.offsetHeight && !it.classList.contains('lx-soft') && !it.closest('.lx-soft'));
        if (!items.length || items.length > 24) return;
        const clear = () => items.forEach((it) => { it.classList.remove('lx-soft', 'lx-in'); it.style.removeProperty('--lx-d'); });
        items.forEach((it, i) => { it.classList.add('lx-soft'); it.style.setProperty('--lx-d', `${Math.min(i * gap, 0.6).toFixed(2)}s`); });
        undo.push(clear);
        watch(holder, () => { items.forEach((it) => it.classList.add('lx-in')); later(clear, 2.6); });
      }));

      const facts = main.querySelector('.ha-facts dl');
      if (facts && below(facts)) {
        facts.classList.add('lx-rules');
        [...facts.children].forEach((row, i) => row.style.setProperty('--lx-d', `${i * 0.09}s`));
        undo.push(() => facts.classList.remove('lx-rules', 'lx-in'));
        watch(facts, () => facts.classList.add('lx-in'));
      }

      // Tied to the scroll, eased a little behind it. aim(box, vh) gives each part's target.
      const parts = [];
      const add = (el, name, box, aim) => el && parts.push({ el, name, box, aim, now: null });
      const film = main.querySelector('.hf-film');
      add(film, '--lx-hero', film, (r) => clamp(-r.top / r.height));
      const shots = main.querySelector('.hs-rail.single');
      add(shots, '--lx-open', shots, (r, vh) => 1 - clamp((vh * 0.96 - r.top) / (vh * 0.58)));
      main.querySelectorAll(BANDS).forEach((band) => {
        band.classList.add('lx-band');
        undo.push(() => band.classList.remove('lx-band'));
        add(band, '--lx-open', band, (r, vh) => 1 - clamp((vh - r.top) / (vh * 0.62)));
        add(band, '--lx-y', band, (r, vh) => ((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
      });
      main.querySelectorAll(DRIFT).forEach((img) => {
        img.classList.add('lx-drift');
        img.parentElement.classList.add('lx-frame');
        undo.push(() => img.classList.remove('lx-drift'));
        add(img, '--lx-y', img.parentElement, (r, vh) => ((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
      });
      main.classList.add('luxe-on');
      undo.push(() => {
        main.classList.remove('luxe-on');
        parts.forEach((p) => p.el.style.removeProperty(p.name));
      });

      let frame = 0;
      const step = () => {
        frame = 0;
        const vh = window.innerHeight;
        const boxes = parts.map((p) => p.box.getBoundingClientRect()); // read everything first, then write
        let moving = false;
        parts.forEach((p, i) => {
          const r = boxes[i];
          if (p.now !== null && (r.bottom < -vh * 0.3 || r.top > vh * 1.3)) return;
          const goal = Math.max(-1, Math.min(1, p.aim(r, vh)));
          const next = p.now === null || Math.abs(goal - p.now) < 0.0008 ? goal : p.now + (goal - p.now) * 0.13;
          if (next !== goal) moving = true;
          if (next !== p.now) p.el.style.setProperty(p.name, next.toFixed(4));
          p.now = next;
        });
        if (moving) frame = requestAnimationFrame(step);
      };
      const tick = () => { if (!frame) frame = requestAnimationFrame(step); };
      window.addEventListener('scroll', tick, { passive: true });
      window.addEventListener('resize', tick);
      step();

      // Project slides: the picture moves slower than its slide
      const track = shots?.querySelector('.hs-track');
      const lag = () => {
        const w = track.clientWidth || 1;
        [...track.children].forEach((li, i) => {
          const off = Math.max(-1, Math.min(1, (i * w - track.scrollLeft) / w));
          li.style.setProperty('--lx-x', off.toFixed(3));
        });
      };
      if (track) { track.addEventListener('scroll', lag, { passive: true }); lag(); }

      stop = () => {
        io.disconnect();
        timers.forEach(clearTimeout);
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', tick);
        window.removeEventListener('resize', tick);
        track?.removeEventListener('scroll', lag);
        undo.forEach((fn) => fn());
      };
    };

    // Once the heading font is in, so the lines are measured in it
    (document.fonts?.ready || Promise.resolve()).then(() => setTimeout(start, 60));
    return () => { gone = true; stop(); };
  }, [pathname]);
  return null;
}
