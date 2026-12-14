'use client';

import { useEffect, useId, useState } from 'react';
import { WELCOME_EXCLUDE } from '@/data/welcome';
import { usePathname } from '@/lib/sitePath';
import { local } from '@/lib/storage';
import { trackEvent } from '@/lib/tracking';
import { visitorId } from '@/lib/visitor';
import './SitePoll.css';

// A site poll for visitors (owner, December 14 2026; written and switched on at /admin/polls/, lib/polls.js). No login: the answer is saved with
// a random visitor id (lib/visitor.js), one per poll.
//   placement="articles": a card at the end of each blog article (components/templates/BlogPost.jsx)
//   placement="site": a small card that slides in at the bottom left once the visitor is about halfway down a page (app/layout.js), and waits
//   for the cookie card, the welcome pop-up, the menu and the other pop-ups; ✕ hides that poll for good in this browser.
// After answering: the percentages (when the poll allows it) or a thank-you. GA4 gets poll_answer.
const LOCKS = ['menu-open', 'rm-lock', 'promo-open', 'ep-open', 'welcome-open', 'cookie-open'];
const answeredKey = (id) => `qrs-poll:${id}`;
const hiddenKey = (id) => `qrs-poll-x:${id}`;

export default function SitePoll({ placement = 'articles' }) {
  const pathname = usePathname();
  const uid = useId();
  const [poll, setPoll] = useState(null);
  const [picked, setPicked] = useState([]);
  const [other, setOther] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | done | error
  const [results, setResults] = useState(null);
  const [visible, setVisible] = useState(placement === 'articles');
  const floating = placement === 'site';

  // Look up the poll for this page
  useEffect(() => {
    setPoll(null);
    setPicked([]);
    setOther('');
    setState('idle');
    setResults(null);
    setVisible(!floating);
    if (pathname.startsWith('/admin') || (floating && WELCOME_EXCLUDE.some((p) => pathname.startsWith(p)))) return undefined;
    if (/bot|crawl|spider|lighthouse|pagespeed|headless/i.test(navigator.userAgent)) return undefined;
    const ctrl = new AbortController();
    fetch(`/api/polls/?placement=${placement}&path=${encodeURIComponent(pathname)}`, { signal: ctrl.signal })
      .then((r) => r.json())
      .then(({ poll: p }) => {
        if (!p) return;
        const saved = local.get(answeredKey(p.id));
        if (floating && (saved || local.get(hiddenKey(p.id)))) return; // answered or closed before
        if (saved) {
          setState('done');
          try {
            setResults(JSON.parse(saved).results || null);
          } catch {}
        }
        setPoll(p);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [pathname, placement, floating]);

  // The floating card slides in about halfway down the page, when nothing else is open
  useEffect(() => {
    if (!floating || !poll || visible) return undefined;
    const check = () => {
      const depth = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (depth >= 0.5 && !LOCKS.some((c) => document.body.classList.contains(c))) setVisible(true);
    };
    window.addEventListener('scroll', check, { passive: true });
    const t = setInterval(check, 2500);
    return () => {
      window.removeEventListener('scroll', check);
      clearInterval(t);
    };
  }, [floating, poll, visible]);

  if (!poll || !visible) return null;

  const toggle = (id) => setPicked((cur) => (poll.multiple ? (cur.includes(id) ? cur.filter((c) => c !== id) : [...cur, id]) : [id]));
  const canSend = (picked.length > 0 || other.trim().length > 1) && state !== 'sending';

  async function send(e) {
    e.preventDefault();
    if (!canSend) return;
    setState('sending');
    try {
      const res = await fetch('/api/polls/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pollId: poll.id, choices: picked, other: other.trim(), path: pathname, visitor: visitorId(), website: e.currentTarget.website.value }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'failed');
      local.set(answeredKey(poll.id), JSON.stringify({ at: Date.now(), results: data.results || null }));
      setResults(data.results || null);
      setState('done');
      trackEvent('poll_answer', { poll_id: poll.id, poll_placement: placement, page_path: pathname });
    } catch {
      setState('error');
    }
  }

  // Closed (✕ or Close after answering): gone for good in this browser, on every page; dropping the poll also stops the scroll watcher
  function hide() {
    local.set(hiddenKey(poll.id), '1');
    setVisible(false);
    setPoll(null);
  }

  const pct = (id) => results?.find((r) => r.id === id)?.pct ?? 0;
  return (
    <aside className={`sp${floating ? ' sp-float' : ''}`} aria-labelledby={`${uid}-q`}>
      {floating && (
        <button type="button" className="sp-x" onClick={hide} aria-label="Close the poll">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      )}
      <p className="sp-kicker">Quick question</p>
      <p className="sp-q" id={`${uid}-q`}>
        {poll.question}
      </p>
      {poll.description && <p className="sp-d">{poll.description}</p>}
      {state === 'done' ? (
        <div className="sp-done" role="status">
          {results ? (
            <ul className="sp-results">
              {poll.options.map((o) => (
                <li key={o.id}>
                  <span className="sp-r-top">
                    <span>{o.label}</span>
                    <b>{pct(o.id)}%</b>
                  </span>
                  <span className="sp-bar" aria-hidden="true">
                    <i style={{ width: `${pct(o.id)}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="sp-thanks">Thanks! Your answer helps us write about what matters to you.</p>
          {floating && (
            <button type="button" className="sp-link" onClick={hide}>
              Close
            </button>
          )}
        </div>
      ) : (
        <form onSubmit={send} noValidate>
          <fieldset className="sp-opts">
            <legend className="sr-only">{poll.multiple ? 'Choose all that apply' : 'Choose one'}</legend>
            {poll.options.map((o) => (
              <label key={o.id} className={`sp-opt${picked.includes(o.id) ? ' on' : ''}`}>
                <input type={poll.multiple ? 'checkbox' : 'radio'} name={`${uid}-opt`} value={o.id} checked={picked.includes(o.id)} onChange={() => toggle(o.id)} />
                <span>{o.label}</span>
              </label>
            ))}
          </fieldset>
          {poll.allow_other && (
            <label className="sp-other">
              <span>Something else?</span>
              <input type="text" maxLength={140} value={other} onChange={(e) => setOther(e.target.value)} placeholder="A few words" />
            </label>
          )}
          <input className="sp-trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {poll.multiple && <p className="sp-hint">Choose all that apply.</p>}
          {state === 'error' && <p className="sp-err" role="alert">That didn’t go through. Please try again.</p>}
          <button type="submit" className="btn btn-primary sp-send" disabled={!canSend}>
            {state === 'sending' ? 'Sending…' : 'Answer'}
          </button>
        </form>
      )}
    </aside>
  );
}
