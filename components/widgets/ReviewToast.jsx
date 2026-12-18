'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from '@/lib/sitePath';
import { CloseIcon, GoogleLogo } from '@/components/ui/icons';
import { GOOGLE_REVIEWS } from '@/data/reviews';
import { START_PATH } from '@/data/start';
import { QUOTE_PAGE_PATH } from '@/data/pages/freeRoofEstimate';
import { storedConsent } from '@/lib/consent';
import { COOKIE_OK_EVENT } from '@/lib/events';
import { getLiveReviews, officeForPath } from '@/lib/liveReviews';
import { session } from '@/lib/storage';
import './ReviewToast.css';

export default function ReviewToast() {
  const path = usePathname() || '/';
  if ([START_PATH, QUOTE_PAGE_PATH, '/thank-you/'].includes(path)) return null;
  return <Rotation key={path} path={path} />;
}

// Shuffle a copy so the reviews section retains its own ordering.
function shuffleReviews(reviews, previous) {
  const deck = [...reviews];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  // Avoid repeating the last toast across rounds or when live reviews arrive.
  if (previous && deck.length > 1 && deck.at(-1).text === previous.text) {
    deck.unshift(deck.pop());
  }
  return deck;
}

function Rotation({ path }) {
  const [review, setReview] = useState(null);
  const box = useRef(null);
  const dismissed = useRef(false);
  const es = path.startsWith('/es/');

  useEffect(() => {
    if (session.get('rvToastOff')) return;
    let stopped = false, timer, observer, reading = false;
    let pool = GOOGLE_REVIEWS, deck = [], previous = null;
    const section = document.getElementById('reviews');
    if (section && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        reading = entry.isIntersecting;
        if (reading) setReview(null);
      });
      observer.observe(section);
    }

    const cycle = () => {
      if (stopped || dismissed.current) return;
      if (reading || document.hidden || document.body.matches('.cookie-open,.menu-open,.promo-open,.rm-lock') ||
          document.querySelector('dialog[open],input:focus,textarea:focus,select:focus')) {
        timer = setTimeout(cycle, 2000);
        return;
      }
      if (!pool.length) return;
      if (!deck.length) deck = shuffleReviews(pool, previous);
      previous = deck.pop();
      setReview(previous);
      timer = setTimeout(function hide() {
        if (stopped || dismissed.current) return;
        if (box.current?.matches(':hover,:focus-within')) {
          timer = setTimeout(hide, 1000);
          return;
        }
        setReview(null);
        timer = setTimeout(cycle, 9000);
      }, 7000);
    };

    const start = () => {
      getLiveReviews(officeForPath(path)).then((data) => {
        if (!stopped && data?.reviews.length) {
          pool = data.reviews;
          deck = [];
        }
      });
      timer = setTimeout(cycle, 6000);
    };
    if (storedConsent()) start();
    else window.addEventListener(COOKIE_OK_EVENT, start, { once: true });
    return () => {
      stopped = true;
      clearTimeout(timer);
      observer?.disconnect();
      window.removeEventListener(COOKIE_OK_EVENT, start);
    };
  }, [path]);

  if (!review) return null;
  const url = review.reviewUrl || review.profileUrl || review.url;
  return (
    <aside className="rv-toast" ref={box} aria-label={es ? 'Reseña de Google' : 'Google review'}>
      <a className="rv-open" href={url || '/reviews/#reviews'} target={url ? '_blank' : undefined} rel="noopener">
        <span className="rv-avatar" style={{ background: review.color || '#1a73e8' }} aria-hidden="true">
          {review.name[0]}
          {review.photoUrl && <img className="rv-photo" src={review.photoUrl} alt="" width="32" height="32" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.hidden = true; }} />}
        </span>
        <span className="rv-body">
          <strong className="rv-name">{review.name}</strong>
          <span className="rv-source"><GoogleLogo width="14" height="14" /> Google <span className="rv-stars" aria-label="5/5">★★★★★</span></span>
          <span className="rv-text">{review.text}</span>
        </span>
      </a>
      <button className="rv-close" type="button" aria-label={es ? 'Cerrar reseñas' : 'Dismiss reviews'} onClick={() => {
        dismissed.current = true;
        session.set('rvToastOff', '1');
        setReview(null);
      }}><CloseIcon width="15" height="15" /></button>
    </aside>
  );
}
