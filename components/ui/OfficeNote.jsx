'use client';

import useLang from '@/components/ui/useLang';
import useOfficeState from '@/components/ui/useOfficeState';
import { PHONE, TEL } from '@/data/site';
import './OfficeNote.css';

// One line about whether the office is answering right now (lib/officeHours.js), shown under the hero buttons and at the top of the estimate form
// (owner, November 30 2026: "more people to call during business hours"). Open: call now, you reach our office. Closed: send the form and we
// call when we open; water coming in still calls (emergency calls after hours, as the emergency page says). Nothing before hydration.
// `tone`: 'dark' on a photo or navy hero, 'light' on paper.
export default function OfficeNote({ tone = 'light', className = '' }) {
  const { tr } = useLang();
  const s = useOfficeState();
  if (!s) return <p className={`office-note ${tone} ${className}`} aria-hidden="true" />;
  return (
    <p className={`office-note ${tone} ${s.open ? 'is-open' : 'is-closed'} ${className}`} role="status">
      <span className="on-dot" aria-hidden="true" />
      {s.open ? (
        <>
          <b>{tr('Open now until {time}.', { time: s.closes })}</b> {tr('Call and you’ll reach our office, not a call center:')} <a href={TEL}>{PHONE}</a>
        </>
      ) : (
        <>
          <b>{tr('We’re closed right now.')}</b> {tr('Send a request and we’ll call you {when}. Water coming in?', { when: tr(s.next) })} <a href={TEL}>{tr('Call anyway')}</a>{tr(', we take emergency calls after hours.')}
        </>
      )}
    </p>
  );
}
