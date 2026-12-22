'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const Arrow = ({ back }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
);

// A sideways row on the browser's own scroll-snap (swipe, trackpad and keyboard all work without this file) with previous / next buttons.
// single: one slide at a time with an "1 / 8" counter. reset: a value that sends the row back to its start when it changes (the card filters).
export default function Rail({ children, label, single = false, total = 0, reset, className = '', lang = 'en' }) {
  const track = useRef(null);
  const [at, setAt] = useState({ i: 0, start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const next = { i: single ? Math.round(el.scrollLeft / Math.max(1, el.clientWidth)) : 0, start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 };
    setAt((was) => (was.i === next.i && was.start === next.start && was.end === next.end ? was : next));
  }, [single]);

  useEffect(() => {
    if (track.current) track.current.scrollLeft = 0;
    measure();
  }, [reset, measure]);

  useEffect(() => {
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    return () => ro.disconnect();
  }, [measure]);

  const move = (dir) => {
    const el = track.current;
    const card = el.querySelector('li:not([hidden])');
    const step = single ? el.clientWidth : Math.max(1, Math.floor(el.clientWidth / card.offsetWidth)) * (card.offsetWidth + 16);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <div className={`hs-rail${single ? ' single' : ''} ${className}`}>
      {single && <p className="hs-count" aria-live="polite">{at.i + 1} / {total}</p>}
      <ul className="hs-track" ref={track} onScroll={measure} tabIndex={0} aria-label={label}>{children}</ul>
      <div className="hs-arrows" hidden={at.start && at.end}>
        <button type="button" onClick={() => move(-1)} disabled={at.start} aria-label={lang === 'es' ? 'Anterior' : 'Previous'}><Arrow back /></button>
        <button type="button" onClick={() => move(1)} disabled={at.end} aria-label={lang === 'es' ? 'Siguiente' : 'Next'}><Arrow /></button>
      </div>
    </div>
  );
}
