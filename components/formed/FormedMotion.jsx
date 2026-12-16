'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from '@/lib/sitePath';

// Leave text readable throughout. Only reveal media and rows below the first screen.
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

export default function FormedMotion() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const line = useRef(null);

  // Animate after a route commits. Never delay navigation or recreate the page tree.
  useLayoutEffect(() => {
    const changed = previous.current !== pathname;
    previous.current = pathname;
    if (!changed || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const main = document.querySelector('body.fm-site main:not(.lp)');
    if (!main?.animate || !line.current) return;
    const fade = main.animate([{ opacity: 0.72 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
    const sweep = line.current.animate([
      { transform: 'scaleX(0)', opacity: 1 },
      { transform: 'scaleX(1)', opacity: 1, offset: 0.68 },
      { transform: 'scaleX(1)', opacity: 0 },
    ], { duration: 620, easing: 'cubic-bezier(.22,.68,.32,1)' });
    return () => {
      fade.cancel();
      sweep.cancel();
    };
  }, [pathname]);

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

    // Draw each section rule once, even for sections taller than the viewport.
    const rules = [...main.querySelectorAll(':scope > section:not(.proofbar-strip,.hero,.qh-hero,.pd-hero,.pr,.final)')];
    const ruleIo = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        ruleIo.unobserve(entry.target);
        entry.target.setAttribute('data-fm-rule', '');
      }
    });
    rules.filter(below).forEach((section) => ruleIo.observe(section));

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
          it.style.setProperty('--fm-d', `${Math.min(i * gap, 240)}ms`);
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
      { rootMargin: '0px 0px -8% 0px', threshold: 0 }
    );
    groups.forEach(([h]) => riseIo.observe(h));

    return () => {
      ruleIo.disconnect();
      rules.forEach((section) => section.removeAttribute('data-fm-rule'));
      imgIo.disconnect();
      riseIo.disconnect();
      timers.forEach(clearTimeout);
      main.querySelectorAll('[data-fm-img],[data-fm-rise]').forEach((el) => {
        el.removeAttribute('data-fm-img');
        el.removeAttribute('data-fm-rise');
        el.style.removeProperty('--fm-d');
      });
    };
  }, [pathname]);
  return <span ref={line} className="fm-route-line" aria-hidden="true" />;
}
