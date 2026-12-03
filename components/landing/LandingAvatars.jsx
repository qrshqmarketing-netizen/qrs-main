'use client';

import { useEffect, useState } from 'react';
import { getLiveReviews } from '@/lib/liveReviews';

// The avatars in the ad landing pages' hero (December 3 2026): real Google reviewers. The page is built with the hand-picked reviewers' initials
// (data/reviews.js), so it paints at once; after load the same single /api/google-reviews/ request the review sections use (lib/liveReviews.js,
// never cached or stored, as Google requires) brings the live 5-star reviews, and the first four reviewers with a profile photo take their place.
// Each photo links to the reviewer's Google profile (Google's attribution rule for review content). No live reviews (no GOOGLE_PLACES_KEY, an
// error): the initials stay.
export default function LandingAvatars({ fallback }) {
  const [live, setLive] = useState(null);

  useEffect(() => {
    let off = false;
    const run = () =>
      getLiveReviews().then((data) => {
        if (off || !data) return;
        const seen = new Set();
        const people = data.reviews.filter((r) => r.photoUrl && !seen.has(r.name) && seen.add(r.name)).slice(0, 4);
        if (people.length) setLive(people);
      });
    // after the page has painted: the avatars aren't worth delaying anything for
    const id = 'requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 2500 }) : setTimeout(run, 1200);
    return () => {
      off = true;
      if ('cancelIdleCallback' in window) cancelIdleCallback(id);
      else clearTimeout(id);
    };
  }, []);

  if (!live) {
    return (
      <span className="lp-avatars" aria-hidden="true">
        {fallback.map((r) => (
          <i key={r.name} style={{ background: r.color }}>
            {r.name[0]}
          </i>
        ))}
      </span>
    );
  }

  // Fewer than four live reviewers with a photo: the hand-picked initials fill the row
  const fill = fallback.filter((r) => !live.some((l) => l.name === r.name)).slice(0, 4 - live.length);
  return (
    <span className="lp-avatars is-live">
      {live.map((r) =>
        r.profileUrl ? (
          <a key={r.name} href={r.profileUrl} target="_blank" rel="noopener noreferrer nofollow" aria-label={`${r.name} on Google`} title={r.name}>
            <img src={r.photoUrl} alt="" width="34" height="34" referrerPolicy="no-referrer" decoding="async" />
          </a>
        ) : (
          <span key={r.name} title={r.name}>
            <img src={r.photoUrl} alt="" width="34" height="34" referrerPolicy="no-referrer" decoding="async" />
          </span>
        )
      )}
      {fill.map((r) => (
        <i key={r.name} style={{ background: r.color }} aria-hidden="true">
          {r.name[0]}
        </i>
      ))}
    </span>
  );
}
