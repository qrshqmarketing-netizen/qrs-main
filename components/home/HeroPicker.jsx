'use client';

import { useState } from 'react';
import SiteLink from '@/components/ui/SiteLink';
import { NEEDS, startHref } from '@/data/start';

// "What do you need?" in the home hero (owner, December 30 2026): the visitor picks a job and "Free Estimate" opens the request window
// (components/widgets/EstimatePopup.jsx) with that answer filled in, on the next question. The jobs are the form's own first question
// (NEEDS, data/start.js) plus the two kinds of building it asks about next. Without JavaScript the button opens /start/.
const CHOICES = [
  ...NEEDS.filter((n) => n.id !== 'unsure').map((n) => ({ id: n.id, label: n.label, href: startHref(n.id) })),
  { id: 'commercial', label: 'Commercial roofing', href: startHref('', 'commercial') },
  { id: 'hoa', label: 'HOA or multi-family roofing', href: startHref('', 'hoa') },
  { id: 'unsure', label: 'Not sure yet', href: startHref('unsure') },
];

export default function HeroPicker() {
  const [pick, setPick] = useState('');
  return (
    <div className="hb-pick">
      <span className="hb-pick-field">
        <select aria-label="What do you need?" value={pick} onChange={(e) => setPick(e.target.value)}>
          <option value="">What do you need?</option>
          {CHOICES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
      </span>
      <SiteLink className="hf-btn solid" href={CHOICES.find((c) => c.id === pick)?.href || startHref()}>Free Estimate</SiteLink>
    </div>
  );
}
