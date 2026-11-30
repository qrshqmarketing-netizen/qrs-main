'use client';

import useLang from '@/components/ui/useLang';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowRight, CloseIcon, RefreshIcon } from '@/components/ui/icons';
import { CHAT_MAX_CHARS, CHIP_PROMPTS } from '@/data/assistant';
import { ask, getServerSnapshot, getSnapshot, newChat as resetChat, startChat, subscribe } from '@/lib/assistantStore';
import { PHONE, TEL } from '@/data/site';
import { session } from '@/lib/storage';
import './RoofAssistant.css';

// QRS Roof Assistant: floating chat bubble + panel (answers and settings in data/assistant.js)
export default function RoofAssistant() {
  const { tr } = useLang(); // the teaser in Spanish on /es/
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false); // stops the pulse + red dot after the first visit
  const [teaser, setTeaser] = useState(false);
  // The conversation lives in lib/assistantStore.js, shared with the home page's "Ask about your roof" section
  const { messages, chips, typing } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [text, setText] = useState('');

  const openRef = useRef(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const formRef = useRef(null);
  const bubbleRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // The home page's section can hand the conversation to the bubble ("Continue in the chat window")
  useEffect(() => {
    const onOpen = () => openChat();
    window.addEventListener('qrs:assistant-open', onOpen);
    return () => window.removeEventListener('qrs:assistant-open', onOpen);
  });

  // First visit this session: show the "Hi!" teaser after a few seconds (after the cookie notice, if it's up)
  useEffect(() => {
    if (session.get('qaSeen')) {
      setSeen(true);
      return;
    }
    let t;
    const show = () => {
      if (document.body.classList.contains('cookie-open')) t = setTimeout(show, 2000);
      else if (!openRef.current) setTeaser(true);
    };
    t = setTimeout(show, 4000);
    return () => clearTimeout(t);
  }, []);

  // Keep the newest message in view
  useEffect(() => {
    const log = logRef.current;
    log.scrollTop = log.scrollHeight;
  }, [messages, typing]);

  function openChat() {
    setOpen(true);
    setSeen(true);
    session.set('qaSeen', '1');
    startChat();
    setTimeout(() => inputRef.current.focus({ preventScroll: true }), 230);
  }

  function closeChat() {
    setOpen(false);
    bubbleRef.current.focus({ preventScroll: true });
  }

  // Clears the conversation and starts fresh (lib/assistantStore.js)
  function newChat() {
    setText('');
    resetChat();
    inputRef.current.focus({ preventScroll: true });
  }

  const onTeaserClick = (e) => {
    if (e.target.id === 'qaTeaserX') {
      setTeaser(false);
      setSeen(true);
      session.set('qaSeen', '1');
    } else openChat();
  };

  // Links in answers: data-qa-close links close the chat on phones so the page is visible.
  // Page links change pages without a reload; section links (#…) fall back to the home page's section.
  const onLogClick = (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    if (link.hasAttribute('data-qa-close') && window.matchMedia('(max-width:620px)').matches) closeChat();
    const href = link.getAttribute('href') || '';
    if (href.startsWith('/')) {
      e.preventDefault();
      router.push(href);
    } else if (href.length > 1 && href.startsWith('#') && !document.getElementById(href.slice(1))) {
      e.preventDefault();
      router.push('/' + href);
    }
  };

  const onInput = (e) => {
    setText(e.target.value.slice(0, CHAT_MAX_CHARS));
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  };

  const onInputKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      formRef.current.requestSubmit();
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setText('');
    inputRef.current.style.height = '';
    ask(value);
  };

  return (
    <div className={'qa' + (open ? ' open' : '') + (seen ? ' seen' : '')} id="qa">
      <div className="qa-teaser" id="qaTeaser" hidden={!teaser} onClick={onTeaserClick}>
        {tr('Hi! Questions about your roof? I can help.')}
        <button type="button" id="qaTeaserX" aria-label="Dismiss">&times;</button>
      </div>

      <section className="qa-panel" id="qaPanel" role="dialog" aria-modal="false" aria-labelledby="qaTitle" onKeyDown={(e) => e.key === 'Escape' && closeChat()}>
        <header className="qa-head">
          <span className="qa-avatar" aria-hidden="true">
            <Image src="/icon-192.png" alt="" width={32} height={32} />
          </span>
          <div className="qa-title">
            <b id="qaTitle">QRS Roof Assistant</b>
            <span>Usually replies instantly</span>
          </div>
          <button className="qa-new" type="button" id="qaNew" aria-label="Start a new chat" onClick={newChat}>
            <RefreshIcon />
          </button>
          <button className="qa-x" type="button" id="qaClose" aria-label="Close chat" onClick={closeChat}>
            <CloseIcon />
          </button>
        </header>

        <div className="qa-log" id="qaLog" aria-live="polite" ref={logRef} onClick={onLogClick}>
          {messages.map((m) => (
            // Bot answers are trusted HTML from data/assistant.js; visitor text is escaped first
            <div className={'qa-msg ' + m.role} key={m.id} dangerouslySetInnerHTML={{ __html: m.html }} />
          ))}
          {typing && (
            <div className="qa-msg bot qa-typing" aria-label="Assistant is typing">
              <i></i><i></i><i></i>
            </div>
          )}
        </div>
        <div className="qa-chips" id="qaChips">
          {chips.map((label) => (
            <button type="button" className="qa-chip" key={label} onClick={() => ask(CHIP_PROMPTS[label] || label, label)}>
              {label}
            </button>
          ))}
        </div>

        <form className="qa-form" id="qaForm" ref={formRef} onSubmit={onSubmit}>
          <label htmlFor="qaInput" className="sr-only">Message</label>
          <textarea id="qaInput" rows={1} maxLength={CHAT_MAX_CHARS} placeholder="Ask about your roof…" autoComplete="off" ref={inputRef} value={text} onChange={onInput} onKeyDown={onInputKeyDown} />
          {text.length >= CHAT_MAX_CHARS - 100 && <span className="qa-count" aria-live="polite">{CHAT_MAX_CHARS - text.length} left</span>}
          <button className="qa-send" type="submit" id="qaSend" aria-label="Send message" disabled={!text.trim()}>
            <ArrowRight />
          </button>
        </form>
        <p className="qa-consent">
          By sharing your phone or email here, you agree QRS may contact you about your request by phone, text or email. <a href="/privacy-policy/">Privacy Policy</a>
        </p>
        <div className="qa-foot">
          <span>AI assistant · answers may need confirming</span>
          <a href={TEL}>{PHONE}</a>
        </div>
      </section>

      <button
        className="qa-bubble"
        type="button"
        id="qaBubble"
        ref={bubbleRef}
        aria-label={open ? 'Close chat' : 'Chat with the QRS assistant'}
        aria-expanded={open}
        aria-controls="qaPanel"
        onClick={() => (open ? closeChat() : openChat())}
      >
        <svg className="qa-ic-open" viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 5C11.2 5 4 11.1 4 18.7c0 4.1 2.1 7.8 5.5 10.3L8 35l7.1-3.6c1.6.4 3.2.6 4.9.6 8.8 0 16-6.1 16-13.3S28.8 5 20 5Z" fill="#fff" />
          <circle cx="13.5" cy="18.7" r="2.2" fill="#d4b572" />
          <circle cx="20" cy="18.7" r="2.2" fill="#d4b572" />
          <circle cx="26.5" cy="18.7" r="2.2" fill="#d4b572" />
        </svg>
        <CloseIcon className="qa-ic-close" strokeWidth={2.8} />
        <span className="qa-dot" aria-hidden="true"></span>
      </button>
    </div>
  );
}
