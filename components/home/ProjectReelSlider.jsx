'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// The reel's panels and controls (see ProjectReel.jsx). The timer is the active timeline segment's CSS animation: when it ends the next project
// opens, and pausing is animation-play-state (data-run="0"), so a paused reel resumes where it stopped. It runs only while at least a third of the
// reel is on screen, the tab is visible, the pointer or keyboard focus isn't in it and the visitor hasn't pressed pause; never for reduced motion.
const pad = (n) => String(n).padStart(2, '0');

export default function ProjectReelSlider({ projects, labels }) {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0); // restarts the timeline segment's animation
  const [userPaused, setUserPaused] = useState(false);
  const [held, setHeld] = useState(false); // pointer over the reel, or focus inside it
  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef(null);
  const focusNext = useRef(false);

  const go = useCallback((i) => {
    setActive(((i % n) + n) % n);
    setCycle((c) => c + 1);
  }, [n]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    const vis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', vis);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting && e.intersectionRatio >= 0.33), { threshold: [0, 0.33, 0.66] });
    if (root.current) io.observe(root.current);
    return () => {
      mq.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', vis);
      io.disconnect();
    };
  }, []);

  // After a keyboard move, focus the newly opened panel's link
  useEffect(() => {
    if (!focusNext.current) return;
    focusNext.current = false;
    root.current?.querySelector('.pr-panel.on .pr-cta')?.focus({ preventScroll: true });
  }, [active]);

  const running = n > 1 && !reduced && !userPaused && !held && inView && !tabHidden; // one project: nothing to move to

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    if (!e.target.closest?.('.pr-track')) return;
    e.preventDefault();
    focusNext.current = true;
    go(active + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1));
  };

  return (
    <div
      ref={root}
      className="pr-reel"
      data-run={running ? '1' : '0'}
      data-reduced={reduced ? '1' : undefined}
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.reel}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={(e) => {
        if (e.target.matches?.(':focus-visible')) setHeld(true); // keyboard focus holds the reel; a tap or click doesn't
      }}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget)) setHeld(false);
      }}
      onKeyDown={onKeyDown}
    >
      <ol className="pr-track">
        {projects.map((p, i) => {
          const on = i === active;
          return (
            <li
              key={p.href}
              className={`pr-panel${on ? ' on' : ''}`}
              aria-roledescription="slide"
              aria-label={`${pad(i + 1)} / ${pad(n)}: ${p.label}`}
              aria-current={on ? 'true' : undefined}
            >
              <div className="pr-media">
                <Image
                  className="pr-img"
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 901px) 64vw, 100vw"
                  quality={75}
                  loading={i < 2 ? 'eager' : 'lazy'}
                />
              </div>
              <span className="pr-shade" aria-hidden="true" />
              <span className="pr-spine" aria-hidden="true">
                <b>{pad(i + 1)}</b>
                <span>{p.place || p.label}</span>
              </span>
              <div className="pr-cap" inert={!on}>
                <p className="pr-num">
                  {pad(i + 1)}
                  <small>/ {pad(n)}</small>
                </p>
                {p.place && <p className="pr-place">{p.place}</p>}
                <h3 className="pr-title">{p.title}</h3>
                {p.description && <p className="pr-desc">{p.description}</p>}
                <ul className="pr-meta">
                  {p.work && <li>{p.work}</li>}
                  {p.photos > 0 && (
                    <li>
                      {p.photos} {labels.photos}
                    </li>
                  )}
                </ul>
                <Link className="pr-cta" href={p.href}>
                  {labels.view}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
              {!on && (
                <button type="button" className="pr-open" onClick={() => go(i)} aria-label={`${labels.show}: ${p.label}`} />
              )}
            </li>
          );
        })}
      </ol>

      {n > 1 && (
      <div className="pr-ctrl">
        <p className="pr-count" aria-live="polite">
          <b>{pad(active + 1)}</b> / {pad(n)}
        </p>
        <div className="pr-seg">
          {projects.map((p, i) => (
            <button
              type="button"
              key={p.href}
              className={`pr-seg-b${i === active ? ' on' : ''}${i < active ? ' done' : ''}`}
              onClick={() => go(i)}
              aria-label={`${labels.show}: ${p.label}`}
              aria-current={i === active ? 'true' : undefined}
            >
              <i key={i === active ? cycle : 'idle'} onAnimationEnd={i === active ? () => go(active + 1) : undefined} />
            </button>
          ))}
        </div>
        <div className="pr-btns">
          <button type="button" className="pr-btn" onClick={() => go(active - 1)} aria-label={labels.prev}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className="pr-btn" onClick={() => go(active + 1)} aria-label={labels.next}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          {!reduced && (
            <button type="button" className="pr-btn" onClick={() => setUserPaused((v) => !v)} aria-label={userPaused ? labels.play : labels.pause} aria-pressed={userPaused}>
              {userPaused ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" className="fill" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14" /></svg>
              )}
            </button>
          )}
        </div>
      </div>
      )}
    </div>
  );
}
