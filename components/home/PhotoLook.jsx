'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// One job's photos in a cell (ProjectBento.jsx): a strip that snaps photo to photo. A finger swipes it; a mouse moving across the cell looks through
// it from left to right and it goes back to the cover when the mouse leaves. The other photos load on the first touch or hover, so the page only
// loads covers. The link repeats the title's link, so it is skipped by the keyboard and screen readers.
export default function PhotoLook({ href, photos, sizes }) {
  const strip = useRef(null);
  const [ready, setReady] = useState(false);
  const [at, setAt] = useState(0);
  const n = photos.length;
  const show = (i) => {
    const el = strip.current;
    if (el && i !== at) el.scrollTo({ left: i * el.clientWidth, behavior: 'instant' });
  };
  return (
    <Link
      className="pb-look"
      href={href}
      tabIndex={-1}
      draggable={false}
      onPointerEnter={() => setReady(true)}
      onTouchStart={() => setReady(true)}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || n < 2) return;
        const box = e.currentTarget.getBoundingClientRect();
        show(Math.max(0, Math.min(n - 1, Math.floor(((e.clientX - box.left) / box.width) * n))));
      }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') show(0); }}
    >
      <span className="pb-strip" ref={strip} tabIndex={-1} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {photos.map((p, i) => (
          <span className="pb-shot" key={p.src}>
            {(i === 0 || ready) && <Image src={p.src} alt={p.alt} fill sizes={sizes} loading={i === 0 ? 'lazy' : 'eager'} draggable={false} />}
          </span>
        ))}
      </span>
      {n > 1 && <span className="pb-ticks" aria-hidden="true">{photos.map((p, i) => <i key={p.src} className={i === at ? 'on' : undefined} />)}</span>}
    </Link>
  );
}
