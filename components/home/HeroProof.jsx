'use client';

import { useEffect, useState } from 'react';
import SiteLink from '@/components/ui/SiteLink';

// The proof pill above the hero heading: one fact at a time, the next every 4 seconds. It stays on the first one for reduced motion and holds
// still while the pointer or keyboard focus is on it.
export default function HeroProof({ items }) {
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => !document.hidden && setI((n) => (n + 1) % items.length), 4000);
    return () => clearInterval(timer);
  }, [held, items.length]);
  const hold = { onMouseEnter: () => setHeld(true), onMouseLeave: () => setHeld(false), onFocus: () => setHeld(true), onBlur: () => setHeld(false) };
  return (
    <SiteLink className="hf-proof" href={items[i].href} {...hold}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.8.9-5 4.7 1.3 6.7L12 17.7 6 21l1.3-6.7-5-4.7 6.8-.9z" /></svg>
      <span key={i}>{items[i].text}</span>
    </SiteLink>
  );
}
