'use client';

import { useEffect, useRef } from 'react';
import QrsLogoSvg from '@/components/ui/QrsLogoSvg';
import './FooterMark.css';

// The large logo inside the footer, from margin to margin above the small print (owner, December 28 2026: moved here from its own section below the
// footer, which is gone; it is the footer's only logo). Its pieces rise into place once, from the bottom line up, the first time it scrolls into view.
// Without JavaScript and for reduced motion it is simply there. Decorative: the company name is in the copyright line.
export default function FooterMark() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < window.innerHeight) return undefined;
    el.classList.add('fk-wait');
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('fk-in');
      seen.disconnect();
    }, { threshold: 0.25 });
    seen.observe(el);
    return () => {
      seen.disconnect();
      el.classList.remove('fk-wait', 'fk-in');
    };
  }, []);

  return <div className="ft-mark" ref={ref} aria-hidden="true"><QrsLogoSvg /></div>;
}
