'use client';

import { useEffect, useRef, useState } from 'react';
import SiteLink from '@/components/ui/SiteLink';
import useLang from '@/components/ui/useLang';
import './FooterTicker.css';

// The footer's moving line of page links (owner, December 31 2026, after a freight company's footer): a switch picks one of two lists and the list drifts past
// in large words, each a link to its own page. It stops under the mouse, for keyboard focus, for a few seconds after a touch, on the pause button and while off
// screen, and can be swiped. Reduced motion: it stands still and scrolls by hand. The page's HTML holds each link once; the copy that closes the loop is added
// in the browser when the line comes near.
export default function FooterTicker({ lists }) {
  const { tr } = useLang();
  const [at, setAt] = useState(0);
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);
  const [off, setOff] = useState(false);
  const [held, setHeld] = useState(false);
  const box = useRef(null), timer = useRef(0);

  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => { setSeen(e.isIntersecting); if (e.isIntersecting) setNear(true); }, { rootMargin: '120px 0px' });
    watch.observe(box.current);
    return () => { watch.disconnect(); clearTimeout(timer.current); };
  }, []);
  const hold = () => { setHeld(true); clearTimeout(timer.current); timer.current = setTimeout(() => setHeld(false), 3500); };

  const row = (l, copy) => (
    <ul className="ftk-list" key={copy ? 'copy' : 'list'} aria-hidden={copy || undefined} inert={copy || undefined}>
      {l.links.map((l) => <li key={l.href}><SiteLink href={l.href} prefetch={false}>{tr(l.label)}</SiteLink></li>)}
    </ul>
  );
  return (
    <div className="ftk" ref={box} data-run={seen && !off && !held ? '1' : undefined}>
      <div className="ftk-bar">
        <div className="ftk-switch" role="group" aria-label={tr('Choose a list of pages')} data-at={at}>
          {lists.map((l, i) => <button type="button" key={l.title} aria-pressed={i === at} onClick={() => setAt(i)}>{tr(l.title)}</button>)}
        </div>
        <button type="button" className="ftk-pause" onClick={() => setOff((v) => !v)} aria-label={tr(off ? 'Start the moving links' : 'Pause the moving links')}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d={off ? 'M5 3l8 5-8 5z' : 'M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z'} fill="currentColor" /></svg>
        </button>
      </div>
      <div className="ftk-view">
        {lists.map((l, i) => (
          <div className={`ftk-row${i === at ? ' is-on' : ''}`} key={l.title} onTouchStart={hold}>
            <div className="ftk-track" style={{ '--ftk-time': `${l.links.length * 5}s` }}>
              {row(l)}
              {near ? row(l, true) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
