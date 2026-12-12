'use client';

/* Motion for the Residential hero scene (HomeStreetPro): the layers lean a few pixels toward the mouse (mouse or trackpad only, eased),
   and every animation in the scene pauses while it is off screen. Nothing runs for reduced motion. */
import { useEffect, useRef } from 'react';

export default function HomeStreetMotion({ className, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-paused', !e.isIntersecting), { threshold: 0 });
    io.observe(el);

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || still) return () => io.disconnect();

    const zone = el.closest('section') || el;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty('--mx', x.toFixed(3));
      el.style.setProperty('--my', y.toFixed(3));
      raf = Math.abs(tx - x) > 0.002 || Math.abs(ty - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (ev) => {
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (ev.clientX - (r.left + r.width / 2)) / (r.width / 2 + 200)));
      ty = Math.max(-1, Math.min(1, (ev.clientY - (r.top + r.height / 2)) / (r.height / 2 + 200)));
      kick();
    };
    const leave = () => { tx = 0; ty = 0; kick(); };
    zone.addEventListener('pointermove', move, { passive: true });
    zone.addEventListener('pointerleave', leave);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      zone.removeEventListener('pointermove', move);
      zone.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
