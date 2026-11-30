'use client';

import { useEffect, useState } from 'react';
import { CALL_TIMES, NOTICED_OPTIONS, PROPERTY_TYPES, ROOF_AGES } from '@/data/estimateOptions';
import { forgetLeadRef, readLeadRef } from '@/lib/leadRefClient';
import './LeadDetails.css';

// "Help us come prepared" on the thank-you page (owner, November 30 2026: the request first, the details after, so a long form never costs a
// lead). Shows only after a request that returned a signed reference (lib/leadRefClient.js); everything is optional, and each question says why we
// ask. The answers go to /api/lead/details/, which emails them to the team and adds them to the lead in Supabase.
export default function LeadDetails() {
  const [ref, setRef] = useState(null);
  const [d, setD] = useState({ propertyType: '', roofAge: '', noticed: [], callTime: '', address: '', notes: '', website: '' });
  const [state, setState] = useState('idle'); // idle | sending | done | error

  useEffect(() => setRef(readLeadRef()), []);
  if (!ref) return null;

  const set = (k) => (e) => setD((v) => ({ ...v, [k]: e.target.value }));
  const toggle = (o) => setD((v) => ({ ...v, noticed: v.noticed.includes(o) ? v.noticed.filter((x) => x !== o) : [...v.noticed, o] }));
  const empty = !d.propertyType && !d.roofAge && !d.noticed.length && !d.callTime && !d.address.trim() && !d.notes.trim();

  async function submit(e) {
    e.preventDefault();
    if (state === 'sending' || empty) return;
    setState('sending');
    try {
      const res = await fetch('/api/lead/details/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ref: ref.ref, ...d }) });
      if (!res.ok) throw new Error(String(res.status));
      forgetLeadRef();
      setState('done');
      try { window.gtag?.('event', 'lead_details', { fields: Object.entries(d).filter(([k, v]) => k !== 'website' && (Array.isArray(v) ? v.length : v)).length }); } catch {}
    } catch {
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <section className="ld" aria-live="polite">
        <div className="container ld-card ld-done">
          <h2>Thanks{ref.name ? `, ${ref.name}` : ''}. We’ve added these to your request.</h2>
          <p>The roofer who calls you will have them in hand.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="ld" aria-labelledby="ld-title">
      <div className="container ld-card">
        <p className="ld-kicker">Optional · about a minute</p>
        <h2 id="ld-title">Help us come prepared</h2>
        <p className="ld-lead">Your request is in. A few details now mean a shorter call and the right roofer for your roof. Skip any you’re not sure about.</p>
        <form onSubmit={submit} noValidate>
          <div className="ld-grid">
            <div className="field">
              <label htmlFor="ld-property">What kind of property is it?</label>
              <select id="ld-property" value={d.propertyType} onChange={set('propertyType')}>
                <option value="">Choose one</option>
                {PROPERTY_TYPES.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
              <small>So we send the roofer who handles that kind of building.</small>
            </div>
            <div className="field">
              <label htmlFor="ld-age">About how old is the roof?</label>
              <select id="ld-age" value={d.roofAge} onChange={set('roofAge')}>
                <option value="">Choose one</option>
                {ROOF_AGES.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
              <small>Age tells us whether to expect a repair or a bigger conversation.</small>
            </div>
          </div>
          <fieldset className="ld-noticed">
            <legend>What have you noticed? <span>Choose any</span></legend>
            <div className="ld-chips">
              {NOTICED_OPTIONS.map((o) => (
                <label key={o} className={'ld-chip' + (d.noticed.includes(o) ? ' on' : '')}>
                  <input type="checkbox" checked={d.noticed.includes(o)} onChange={() => toggle(o)} />
                  {o}
                </label>
              ))}
            </div>
            <small>It points the roofer to the right part of the roof first.</small>
          </fieldset>
          <div className="ld-grid">
            <div className="field">
              <label htmlFor="ld-time">Best time to call you?</label>
              <select id="ld-time" value={d.callTime} onChange={set('callTime')}>
                <option value="">Choose one</option>
                {CALL_TIMES.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
              <small>We’ll try to call when you can pick up.</small>
            </div>
            <div className="field">
              <label htmlFor="ld-address">Street address</label>
              <input id="ld-address" autoComplete="street-address" maxLength={200} placeholder="123 Main St, city" value={d.address} onChange={set('address')} />
              <small>So we can look at the roof from above before we call.</small>
            </div>
          </div>
          <div className="field">
            <label htmlFor="ld-notes">Anything else we should know?</label>
            <textarea id="ld-notes" maxLength={1000} placeholder="Where the stain is, past repairs, gate codes, pets..." value={d.notes} onChange={set('notes')} />
          </div>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="ld-leave-empty">Leave this field empty</label>
            <input id="ld-leave-empty" tabIndex={-1} autoComplete="off" value={d.website} onChange={set('website')} />
          </div>
          {state === 'error' && <p className="ld-error" role="alert">Sorry, that didn’t go through. Your request is still in; you can tell the roofer when they call.</p>}
          <button className="btn btn-gold" type="submit" disabled={state === 'sending' || empty}>
            {state === 'sending' ? 'Sending…' : <>Add these details <span className="arrow">→</span></>}
          </button>
        </form>
      </div>
    </section>
  );
}
