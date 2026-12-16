'use client';

import { useEffect, useId, useState } from 'react';
import T from '@/components/ui/T';

// One footer link column (owner, December 16 2026: "accordions on mobile for the footer menu by labels, a little more compact"). On phones the
// column's label is a button and its links open and close under it (closed to start, one hairline row per label); from 621px it is the usual
// column with a plain label and every link showing. The links are always in the HTML; with no JavaScript (no html[data-js]) they all show.
export default function FooterColumn({ title, children }) {
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const id = useId();
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 621px)');
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  const expanded = wide || open;
  return (
    <nav className={'ft-col ft-acc' + (open ? ' is-open' : '')} aria-label={title}>
      <h3>
        <button type="button" className="ft-acc-btn" aria-expanded={expanded} aria-controls={id} onClick={() => !wide && setOpen((o) => !o)} tabIndex={wide ? -1 : undefined}>
          <T>{title}</T>
          <span className="ft-acc-chev" aria-hidden="true" />
        </button>
      </h3>
      <div className="ft-acc-body" id={id}>
        {children}
      </div>
    </nav>
  );
}
