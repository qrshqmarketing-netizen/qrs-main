'use client';

import { useEffect, useRef } from 'react';

// The numbers of NumbersBand.jsx. Server-rendered with their real values; when the band first comes into view (and only if it was below the fold
// at load, motion is allowed and the browser isn't a crawler or speed test), each number counts up from zero over about 1.4 s, then the real text
// is put back. Items with `still` (a year) never count.
const BOT = /bot|crawl|spider|lighthouse|pagespeed|headless/i;

export default function CountUp({ items }) {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || BOT.test(navigator.userAgent)) return;
    if (root.getBoundingClientRect().top < innerHeight) return; // already on screen at load: leave the numbers as they are
    const nums = [...root.querySelectorAll('[data-count]')];
    nums.forEach((el) => { el.textContent = '0'; });
    let raf = 0;
    let timer = 0;
    const finish = () => nums.forEach((el) => { el.textContent = el.dataset.count; });
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1400);
        const ease = 1 - Math.pow(1 - p, 3);
        nums.forEach((el) => { el.textContent = String(Math.round(Number(el.dataset.count) * ease)); });
        if (p < 1) raf = requestAnimationFrame(tick);
        else finish();
      };
      raf = requestAnimationFrame(tick);
      timer = setTimeout(finish, 2500); // in case animation frames are held (a hidden tab)
    }, { threshold: 0.3 });
    io.observe(root);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(timer); finish(); };
  }, []);
  return (
    <ul className="nband-list" ref={ref}>
      {items.map((it) => (
        <li key={it.label}>
          <span className="nband-num" {...(it.still ? {} : { 'data-count': String(it.value) })}>{it.value}</span>
          <span className="nband-label">{it.label}</span>
        </li>
      ))}
    </ul>
  );
}
