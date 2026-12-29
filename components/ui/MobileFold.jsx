'use client';

import { useRef, useState } from 'react';
import useLang from '@/components/ui/useLang';
import './MobileFold.css';

// Folds a long list on phones (owner, December 16 2026: "fold sections with a lot of cards on mobile, not too hidden, so scrolling is minimal").
// The list's items past the first few carry the class `mfold-x` (the component that renders them decides which: index >= FOLD_AT); on phones
// they stay hidden until "Show all" is pressed, and from 761px everything shows and the button is gone. Every item stays in the page's HTML,
// so search engines and the AI files see the whole list, and the folding only starts with JavaScript (html[data-js], set before the first paint
// by ThemeScript), so a visitor without it still sees everything and nothing jumps. `always` folds at every width (the FAQs). "Show fewer" folds it again and brings the list back into view.
export default function MobileFold({ total, shown, more, less = 'Show fewer', children, className = '', always = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { tr } = useLang();
  const hidden = total - shown;
  if (hidden <= 0) return children;
  const toggle = () => {
    setOpen((o) => !o);
    // folding again: put the top of the list back in view, so the visitor isn't left far below it
    if (open) requestAnimationFrame(() => ref.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
  };
  return (
    <div className={`mfold${always ? ' mfold-all' : ''}${open ? ' is-open' : ''}${className ? ` ${className}` : ''}`} ref={ref}>
      {children}
      <button type="button" className="mfold-btn" aria-expanded={open} onClick={toggle}>
        {open ? tr(less) : tr(more, { n: hidden, total })}
        <span className="mfold-chev" aria-hidden="true" />
      </button>
    </div>
  );
}
