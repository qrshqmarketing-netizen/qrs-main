'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import QrsLogoSvg from '@/components/ui/QrsLogoSvg';
import './BrandReveal.css';

// The last thing on the page, below the footer (owner, December 24 2026): the full logo, large, loading from the bottom up over the newest project's cover
// photo (`photo`, from Footer.jsx: the first in PROJECT_PAGES). A drawer: the section is a window onto a frame fixed to the bottom of the screen, so the
// footer slides up off it and its color melts into the photo. --k0 to --k5 (0 to 1) bring the logo's pieces in one after another as the section opens,
// easing after the scroll. Without JavaScript and for reduced motion the logo is simply there. Not on /start/ or the ad landing pages (HideOnStart in
// Footer.jsx). Decorative: the company name is in the copyright line.
const STARTS = [0.4, 0.3, 0.36, 0.46, 0.53, 0.6]; // chimney, left roof, right roof, then the words from the bottom line up
const LENGTH = 0.36;
const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => 1 - (1 - n) ** 3;

export default function BrandReveal({ photo }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    let now = 0; // how open the drawer looks, following `to` a little behind
    let last = 0;
    const draw = (time) => {
      const r = el.getBoundingClientRect();
      const to = clamp((window.innerHeight - r.top) / r.height); // 0 closed, 1 fully open
      const dt = last ? Math.min(64, time - last) : 16;
      now += (to - now) * (1 - Math.exp(-dt / 170));
      const settled = Math.abs(to - now) < 0.0008;
      if (settled) now = to;
      el.style.setProperty('--open', now.toFixed(4));
      STARTS.forEach((from, i) => el.style.setProperty(`--k${i}`, ease(clamp((now - from) / LENGTH)).toFixed(4)));
      last = settled ? 0 : time;
      frame = settled ? 0 : requestAnimationFrame(draw);
    };
    const tick = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const near = new IntersectionObserver(([entry]) => {
      window.removeEventListener('scroll', tick);
      if (entry.isIntersecting) window.addEventListener('scroll', tick, { passive: true });
      tick();
    }, { rootMargin: '20% 0px' });
    near.observe(el);
    window.addEventListener('resize', tick);
    return () => {
      near.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', tick);
      window.removeEventListener('resize', tick);
    };
  }, []);

  return (
    <div className="brand-reveal" ref={ref} aria-hidden="true">
      <div className="br-frame">
        <div className="br-photo">
          <Image src={photo} alt="" fill sizes="100vw" quality={75} loading="lazy" />
        </div>
        <div className="br-logo"><QrsLogoSvg /></div>
      </div>
    </div>
  );
}
