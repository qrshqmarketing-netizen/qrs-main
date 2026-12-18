'use client';

import { useEffect, useRef } from 'react';
import './HolidayEffects.css';

// Seasonal WebGL snow plus small garland dividers at a few section breaks.
export default function HolidayEffects() {
  const canvasRef = useRef(null);
  const trimRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const trimLayer = trimRef.current;
    if (!canvas || !trimLayer) return undefined;
    document.documentElement.classList.add('holiday-on');

    let cancelled = false;
    let stage = null;
    let resizeObserver;
    let loadHandler;
    let idleId;
    let timeoutId;
    let scrollFrame = 0;
    let sectionTargets = [];
    let heroTargets = [];
    let garlandItems = [];
    let mutationObserver;

    let lastTargets = [];
    let checkTimer = 0;

    // Place every garland where it belongs (now, or on the next frame while scrolling); a new one stays hidden until it is
    // placed, so nothing ever shows at the top of the screen by the header (owner, December 11 2026: "a flicker ... by the header menu").
    const positionAll = () => {
      const footer = document.querySelector('footer');
      // Clip the fixed canvas to the visible hero on both axes.
      const cover = heroTargets[0]?.getBoundingClientRect();
      const top = Math.max(0, cover?.top ?? 0);
      const bottom = Math.min(canvas.clientHeight, cover?.bottom ?? 0);
      const left = Math.max(0, cover?.left ?? 0);
      const right = Math.min(canvas.clientWidth, cover?.right ?? 0);
      const visible = bottom > top && right > left;
      canvas.style.clipPath = visible ? `inset(${top}px ${canvas.clientWidth - right}px ${canvas.clientHeight - bottom}px ${left}px)` : 'inset(100% 0 0)';
      stage?.setVisible(visible);
      const targets = [...sectionTargets, ...(footer ? [footer] : [])];
      garlandItems.forEach((item, index) => {
        const target = targets[index];
        if (!target) return;
        const top = target.tagName === 'FOOTER' ? target.getBoundingClientRect().top - 10 : target.getBoundingClientRect().bottom - 13;
        item.style.transform = `translate3d(0,${Math.round(top)}px,0)`;
        item.classList.add('is-placed');
      });
    };

    const updateGarlandPositions = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        positionAll();
      });
    };

    // Rebuild only when the sections that carry a garland change; otherwise the same garlands just move. (It used to rebuild on every
    // change to the page, and each new garland sat at the top until the next frame: that was the flicker by the header while loading.)
    const placeGarlands = () => {
      const heroSelector = '.qh-project-cover,.hero,.qh-hero:not(.qh-illustration),.st-hero,.hg-hero,.pd-hero,.promo-home,.sv-hero,.lp-hero,.ty-hero';
      const heroes = [...document.querySelectorAll(`main :is(${heroSelector})`)];
      const sections = [...document.querySelectorAll('main section')].filter((section) => !section.parentElement.closest('section') && !section.matches(heroSelector) && !section.matches('.proofbar-strip'));
      const stride = Math.max(2, Math.ceil(sections.length / 5));
      const picked = sections.filter((_, index) => index > 0 && index % stride === 0);
      const footer = document.querySelector('footer');
      const all = [...picked, ...(footer ? [footer] : []), ...heroes];
      if (all.length === lastTargets.length && all.every((el, i) => el === lastTargets[i])) {
        positionAll();
        return;
      }
      lastTargets = all;
      heroTargets[0]?.removeAttribute('data-snow-hero');
      heroTargets = heroes;
      heroTargets[0]?.setAttribute('data-snow-hero', '');
      sectionTargets = picked;
      garlandItems = [...picked, ...(footer ? [footer] : [])].map(() => {
        const item = document.createElement('div');
        item.className = 'holiday-garland';
        item.setAttribute('aria-hidden', 'true');
        item.innerHTML = GARLAND_SVG;
        return item;
      });
      trimLayer.replaceChildren(...garlandItems);
      positionAll();
    };

    // page changes are checked at most every 200 ms, and only for added or removed elements (a label changing its letters doesn't count)
    const scheduleCheck = () => {
      if (checkTimer) return;
      checkTimer = window.setTimeout(() => {
        checkTimer = 0;
        placeGarlands();
      }, 200);
    };

    const start = async () => {
      try {
        const { createHolidaySnow } = await import('./holidayEffectsEngine');
        if (cancelled) return;
        stage = createHolidaySnow(canvas, {
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          onBuild: (amount) => {
            const snowDepth = 14 + amount * 18;
            document.documentElement.style.setProperty('--hero-snow-height', `${snowDepth.toFixed(2)}px`);
          },
        });
        positionAll();
        if (!stage || cancelled) {
          stage?.destroy();
          return;
        }
      } catch {
        // The static garlands and light frost on headings remain if WebGL is unavailable.
      }
    };

    const later = () => {
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(start, { timeout: 1800 });
      else timeoutId = window.setTimeout(start, 400);
    };
    placeGarlands();
    window.addEventListener('scroll', updateGarlandPositions, { passive: true });
    window.addEventListener('resize', updateGarlandPositions, { passive: true });
    resizeObserver = new ResizeObserver((entries) => {
      if (entries.some(({ target }) => target === canvas)) stage?.resize();
      updateGarlandPositions();
    });
    resizeObserver.observe(canvas);
    const main = document.querySelector('main');
    if (main) resizeObserver.observe(main);
    const footer = document.querySelector('footer');
    if (footer) resizeObserver.observe(footer);
    mutationObserver = new MutationObserver((mutations) => {
      // The garland layer is our own fixed overlay: its updates are ignored. Text-only changes (a label decoding) are ignored too.
      const real = mutations.some(({ target, addedNodes, removedNodes }) => target !== trimLayer && !trimLayer.contains(target)
        && [...addedNodes, ...removedNodes].some((node) => node.nodeType === 1));
      if (real) scheduleCheck();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    if (document.readyState === 'complete') later();
    else {
      loadHandler = later;
      window.addEventListener('load', loadHandler, { once: true });
    }

    return () => {
      cancelled = true;
      if (loadHandler) window.removeEventListener('load', loadHandler);
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      window.removeEventListener('scroll', updateGarlandPositions);
      window.removeEventListener('resize', updateGarlandPositions);
      if (checkTimer) window.clearTimeout(checkTimer);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      stage?.destroy();
      heroTargets[0]?.removeAttribute('data-snow-hero');
      document.documentElement.style.removeProperty('--hero-snow-height');
      trimLayer.replaceChildren();
      document.documentElement.classList.remove('holiday-on');
    };
  }, []);

  return (
    <>
      <div className="holiday-garland-layer" ref={trimRef} aria-hidden="true" />
      <canvas className="holiday-snow" ref={canvasRef} aria-hidden="true" />
    </>
  );
}

const GARLAND_SVG = `<svg viewBox="0 0 1200 54" preserveAspectRatio="none" focusable="false" aria-hidden="true">
  <path class="garland-wire" d="M0 5 C170 45 250 48 400 16 S650 -1 800 25 1030 48 1200 7"/>
  <path class="garland-tinsel" d="M0 7 C170 47 250 50 400 18 S650 1 800 27 1030 50 1200 9"/>
  <g class="garland-ornaments">
    <path d="M230 35v7m0 0c-8 0-11 5-11 10a11 8 0 0 0 22 0c0-5-3-10-11-10z"/><path d="M600 14v9m0 0c-9 0-12 6-12 12a12 9 0 0 0 24 0c0-6-3-12-12-12z"/><path d="M960 35v7m0 0c-8 0-11 5-11 10a11 8 0 0 0 22 0c0-5-3-10-11-10z"/>
    <circle cx="230" cy="52" r="3"/><circle cx="600" cy="35" r="3.4"/><circle cx="960" cy="52" r="3"/>
  </g>
  <g class="garland-holly" transform="translate(42 11)"><path d="M0 18c8-14 17-16 24-14-1 8-6 14-16 17 12-2 18 1 21 8-9 3-17 0-23-7-2 11-8 16-17 15 1-9 5-15 13-19-9 3-16 0-21-7 7-6 15-6 25-2z"/><circle cx="1" cy="18" r="3"/><circle cx="7" cy="13" r="3"/><circle cx="8" cy="21" r="3"/></g>
  <g class="garland-holly" transform="translate(1158 11) scale(-1 1)"><path d="M0 18c8-14 17-16 24-14-1 8-6 14-16 17 12-2 18 1 21 8-9 3-17 0-23-7-2 11-8 16-17 15 1-9 5-15 13-19-9 3-16 0-21-7 7-6 15-6 25-2z"/><circle cx="1" cy="18" r="3"/><circle cx="7" cy="13" r="3"/><circle cx="8" cy="21" r="3"/></g>
</svg>`;
