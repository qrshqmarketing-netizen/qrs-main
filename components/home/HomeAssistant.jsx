'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from '@/components/ui/icons';
import useOfficeState from '@/components/ui/useOfficeState';
import { CHAT_MAX_CHARS, CHIP_PROMPTS } from '@/data/assistant';
import { PHONE, TEL } from '@/data/site';
import { ask, getServerSnapshot, getSnapshot, startChat, subscribe } from '@/lib/assistantStore';
import './HomeAssistant.css';

// "Ask about your roof" on the home page (owner, November 30 2026: "most people don't open the chat bubble"): the Roof Assistant inline, as a
// section, with starter questions to tap. Same assistant, same answers and lead saving as the bubble, and the same conversation
// (lib/assistantStore.js): "Continue in the chat window" opens the bubble on it. It says plainly it is an AI assistant, offers a person by phone,
// and hands off by the office hours (lib/officeHours.js): call now while the office is open, leave your number after hours.
const STARTERS = [
  ['There’s a stain on my ceiling', 'There’s a water stain on my ceiling. What should I do?'],
  ['Repair or replace?', 'How do I know if my roof needs a repair or a replacement?'],
  ['Do you work in my city?', 'What areas do you serve?'],
  ['What does an inspection include?', 'What does your roof inspection include?'],
];

export default function HomeAssistant() {
  const { messages, chips, typing } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const office = useOfficeState();
  const [text, setText] = useState('');
  const logRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, typing]);

  const send = (question, shown) => {
    startChat({ quiet: true });
    ask(question, shown);
    try { window.gtag?.('event', 'assistant_section_ask', { starter: Boolean(shown) }); } catch {}
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setText('');
    send(value);
  };

  // Links in answers change pages without a reload; section links (#…) go to the home page's own section
  const onLogClick = (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.startsWith('/')) {
      e.preventDefault();
      router.push(href);
    }
  };

  const started = messages.length > 0;
  return (
    <section className="section has" aria-labelledby="has-title">
      <div className="container has-grid">
        <div className="has-copy">
          <p className="eyebrow">Roof Assistant</p>
          <h2 id="has-title">Not sure what your roof needs? Ask.</h2>
          <p className="has-lead">Describe what you’re seeing and our AI assistant answers in plain English, then helps you book a free roof evaluation. It won’t quote a price; a roofer gives you that in writing after looking at the roof.</p>
          <ul className="has-points">
            <li>Answers from our own pages, in seconds</li>
            <li>Leave your name and number in the chat and we’ll call you</li>
            <li>Rather talk to a person? <a href={TEL}>{PHONE}</a></li>
          </ul>
          {office && (
            <p className={'has-office ' + (office.open ? 'is-open' : 'is-closed')}>
              <span className="on-dot" aria-hidden="true" />
              {office.open ? (
                <>Our office is open until {office.closes}. Faster to talk? <a href={TEL}>Call now</a>.</>
              ) : (
                <>We’re closed right now. Leave your number in the chat and we’ll call you {office.next}.</>
              )}
            </p>
          )}
        </div>
        <div className="has-card">
          <div className="has-head">
            <b>QRS Roof Assistant</b>
            <span>AI assistant · answers may need confirming</span>
          </div>
          <div className="has-log" ref={logRef} aria-live="polite" onClick={onLogClick} data-lenis-prevent="">
            {!started && <div className="qa-msg bot">Hi! Ask me anything about your roof: a leak, a stain, what an inspection covers or whether we work in your area.</div>}
            {messages.map((m) => (
              // Bot answers are trusted HTML from the assistant; visitor text is escaped first (lib/assistantStore.js)
              <div className={'qa-msg ' + m.role} key={m.id} dangerouslySetInnerHTML={{ __html: m.html }} />
            ))}
            {typing && (
              <div className="qa-msg bot qa-typing" aria-label="Assistant is typing">
                <i></i><i></i><i></i>
              </div>
            )}
          </div>
          <div className="has-chips">
            {(started ? chips.map((c) => [c, CHIP_PROMPTS[c] || c]) : STARTERS.map(([label, q]) => [label, q])).map(([label, q]) => (
              <button type="button" key={label} onClick={() => send(q, label)}>{label}</button>
            ))}
          </div>
          <form className="has-form" onSubmit={onSubmit}>
            <label htmlFor="hasInput" className="sr-only">Your question</label>
            <input id="hasInput" maxLength={CHAT_MAX_CHARS} autoComplete="off" placeholder="Ask about your roof…" value={text} onChange={(e) => setText(e.target.value.slice(0, CHAT_MAX_CHARS))} />
            <button type="submit" aria-label="Send" disabled={!text.trim()}>
              <ArrowRight />
            </button>
          </form>
          <p className="has-consent">
            By sharing your phone or email here, you agree QRS may contact you about your request by phone, text or email. <a href="/privacy-policy/">Privacy Policy</a>
          </p>
          {started && (
            <button type="button" className="has-continue" onClick={() => window.dispatchEvent(new Event('qrs:assistant-open'))}>
              Continue in the chat window
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
