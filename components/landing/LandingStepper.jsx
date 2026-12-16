'use client';

import ContactConsent from '@/components/ui/ContactConsent';
import { CONSENT_VERSION } from '@/data/consent';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, PhoneIcon } from '@/components/ui/icons';
import NewsletterCheck from '@/components/ui/NewsletterCheck';
import { ROOFS } from '@/data/start';
import { PHONE, TEL } from '@/data/site';
import { currentAttribution } from '@/lib/attribution';
import { postLead } from '@/lib/endpoints';
import { subscribeNewsletter } from '@/lib/subscribeClient';
import { rememberChatGptUser } from '@/components/ui/ChatGptPixel';
import { rememberLead, trackEvent, trackLead } from '@/lib/tracking';

// The ad landing pages' hero form, two steps (owner, December 3 2026, after a landing page the owner liked; it replaces the three-step version):
//  1. "Step 1 of 2 · 50% Complete": what they need (chips; the ad's choice is picked already, `tags` holds the variant tags it answers), name,
//     phone (required) and email (optional). Next.
//  2. "Step 2 of 2 · 90% Complete": the property's street address and ZIP (required, plain fields since December 4 2026), then optional: the
//     roof type (homes), the property type (commercial, HOA) or whether water is coming in now (emergency; "yes" shows the call button), the
//     company (commercial), the best time to call and notes. Back and the submit button.
// Under both: "100% free" (only where the offer is free: never the commercial survey or the $199 Roof Check), "No obligation", "We never sell
// your data" (the privacy policy says so). Sends to the lead endpoint (source 'landing-page', the answers in the message, the visit's utm tags
// and click ID), then opens /thank-you/, which reports the conversion with lp_name and lp_variant.
// Funnel events for GA4: lp_form_start (the first answer), lp_form_step (step 2 reached), then generate_lead on the thank-you page.
const PROPERTY_TYPES = ['Commercial building', 'HOA or condo association', 'Apartments / multi-family', 'Industrial or warehouse'];
const COMMUNITY = ['HOA or condo association', 'Apartment building', 'Townhome community', 'Mixed-use building'];
const URGENT = ['Yes, water is coming in now', 'No, but it needs attention soon'];
const SECOND = {
  roof: { title: 'What kind of roof is it?', choices: ROOFS.map((r) => r.label) },
  property: { title: 'What kind of property?', choices: PROPERTY_TYPES },
  community: { title: 'What kind of property?', choices: COMMUNITY },
  urgency: { title: 'Is water coming in right now?', choices: URGENT },
};
const CALL_TIMES = ['As soon as possible', 'Morning (8–12)', 'Afternoon (12–5)', 'Any time'];
const STEP_NAMES = ['contact', 'details'];

function Optional() {
  return <span className="lps-opt">Optional</span>;
}

export default function LandingStepper({ page, variant, free = false }) {
  const cfg = page.stepper;
  const second = SECOND[cfg.second];
  const form = { ...page.form, ...variant.form };
  const commercial = Boolean(page.form.askCompany);
  const pre = cfg.needs.findIndex((n) => n.tags?.includes(variant.tag));
  const preIndex = pre >= 0 ? pre : cfg.needs.findIndex((n) => n.service === variant.service);
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState(preIndex);
  const [pick, setPick] = useState('');
  // The roof question takes several answers (owner, December 4 2026: a house can have tile and a flat section); "Not sure" stands alone
  const [roofs, setRoofs] = useState([]);
  const multi = cfg.second === 'roof';
  const toggleRoof = (c) =>
    setRoofs((v) => (v.includes(c) ? v.filter((x) => x !== c) : c === 'Not sure' ? [c] : [...v.filter((x) => x !== 'Not sure'), c]));
  const [when, setWhen] = useState('');
  const [f, setF] = useState({ name: '', phone: '', email: '', address: '', zip: '', company: '', notes: '', website: '' });
  const [news, setNews] = useState(true); // as on QuickLeadForm: "email me the latest news", only counts with an email
  const [state, setState] = useState({ status: 'idle', error: '' });
  const started = useRef(false);
  const title = useRef(null);
  const lp = { lp_name: page.name, lp_variant: variant.tag };

  const start = () => {
    if (started.current) return;
    started.current = true;
    trackEvent('lp_form_start', lp);
  };
  const go = (to) => {
    setState({ status: 'idle', error: '' });
    setStep(to);
    trackEvent('lp_form_step', { ...lp, step: to + 1, step_name: STEP_NAMES[to] });
  };
  // Focus the new step's question so keyboards and screen readers follow along (not on the first render)
  const shown = useRef(false);
  useEffect(() => {
    if (!shown.current) {
      shown.current = true;
      return;
    }
    title.current?.focus({ preventScroll: true });
  }, [step]);

  const set = (k) => (e) => {
    start();
    setF((v) => ({ ...v, [k]: k === 'zip' ? e.target.value.replace(/\D/g, '').slice(0, 5) : e.target.value }));
  };

  function next(e) {
    e.preventDefault();
    const digits = f.phone.replace(/\D/g, '').length;
    if (need < 0) return setState({ status: 'idle', error: 'Please choose what you need.' });
    if (f.name.trim().length < 2) return setState({ status: 'idle', error: 'Please enter your name.' });
    if (digits < 10 || digits > 15) return setState({ status: 'idle', error: 'Please enter your full phone number, including the area code.' });
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) return setState({ status: 'idle', error: 'Please check your email address, or leave it empty.' });
    go(1);
  }

  async function submit(e) {
    e.preventDefault();
    if (state.status === 'sending') return;
    if (f.address.trim().length < 4) return setState({ status: 'idle', error: 'Please enter the property’s street address.' });
    if (f.zip.length !== 5) return setState({ status: 'idle', error: 'Please enter the property’s 5-digit ZIP code.' });
    setState({ status: 'sending', error: '' });
    const chosen = cfg.needs[need] || { label: 'Not sure yet', service: variant.service };
    // roofType takes one value (the first chosen); every chosen roof is listed in the message
    const roof = multi ? ROOFS.find((r) => r.label === roofs[0])?.value || '' : '';
    try {
      const res = await postLead({
        source: 'landing-page',
        consent: CONSENT_VERSION,
        name: f.name.trim(),
        phone: f.phone.trim(),
        email: f.email.trim(),
        zip: f.zip,
        address: f.address.trim().slice(0, 300),
        service: chosen.service,
        roofType: roof,
        message: [
          `Ad landing page: ${page.name}${variant.tag !== 'default' ? ` (${variant.tag})` : ''}.`,
          `Needs: ${chosen.label}`,
          multi && roofs.length && `Roof type${roofs.length > 1 ? 's' : ''}: ${roofs.join(', ')}`,
          pick && (cfg.second === 'property' || cfg.second === 'community') && `Property: ${pick}`,
          pick && cfg.second === 'urgency' && `Water coming in now: ${pick.startsWith('Yes') ? 'yes' : 'no'}`,
          commercial && f.company.trim() && `Company / property: ${f.company.trim().slice(0, 120)}`,
          when && `Best time to call: ${when}`,
          f.notes.trim() && `Notes: ${f.notes.trim().slice(0, 1000)}`,
        ].filter(Boolean).join('\n'),
        website: f.website,
        page: page.path,
        utm: currentAttribution(),
      });
      if (!res.ok) throw new Error(String(res.status));
      if (news && f.email.trim()) subscribeNewsletter({ email: f.email, name: f.name, source: 'landing-page' }, { keepalive: true }).catch(() => {});
      const extra = { ...lp, lp_need: chosen.label };
      await rememberChatGptUser({ email: f.email, phone: f.phone, zip: f.zip }); // hashed, for ChatGPT ads matching
      if (!rememberLead(`lp_${page.name}`, extra)) trackLead(`lp_${page.name}`, extra);
      window.location.assign('/thank-you/');
    } catch {
      setState({ status: 'idle', error: `Something went wrong. Please try again, or call us at ${PHONE}.` });
    }
  }

  const urgentNow = cfg.second === 'urgency' && pick.startsWith('Yes');
  const pct = step === 0 ? 50 : 90;

  return (
    <div className="lps" data-step={step + 1}>
      <div className="lps-head">
        <p className="lps-count">
          <span>Step {step + 1} of 2</span>
          <span>{pct}% Complete</span>
        </p>
        <div className="lps-bar" role="progressbar" aria-label="Form progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
          <span style={{ width: `${pct}%` }} />
        </div>
        <p className="lps-title">{form.title}</p>
        <p className="lps-time">{step === 0 ? 'Takes about 30 seconds' : 'Almost done. Where is the property?'}</p>
      </div>

      {step === 0 && (
        <form className="lps-step" method="post" onSubmit={next} noValidate>
          <fieldset>
            <legend ref={title} tabIndex={-1}>
              What do you need?
            </legend>
            <div className="lps-chips">
              {cfg.needs.map((n, i) => (
                <button key={n.label} type="button" className={'lps-chip' + (i === need ? ' on' : '')} aria-pressed={i === need} onClick={() => { start(); setNeed(i); setState({ status: 'idle', error: '' }); }}>
                  {n.label}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="lps-field">
            <span>Name</span>
            <input name="name" autoComplete="name" value={f.name} onChange={set('name')} placeholder="Your name" required />
          </label>
          <label className="lps-field">
            <span>Phone</span>
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} placeholder="(310) 555-0123" required />
          </label>
          <label className="lps-field">
            <span>
              Email <Optional />
            </span>
            <input name="email" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set('email')} placeholder="you@example.com" />
          </label>
          <label className="lps-hp" aria-hidden="true">
            <span>Leave this field empty</span>
            <input name="lps-leave-empty" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" value={f.website} onChange={set('website')} />
          </label>
          {state.error && <p className="lps-error" role="alert">{state.error}</p>}
          <button className="btn btn-gold lps-go" type="submit">
            Next <ArrowRight />
          </button>
        </form>
      )}

      {step === 1 && (
        <form className="lps-step" method="post" onSubmit={submit} noValidate>
          <p className="lps-sr" ref={title} tabIndex={-1}>
            Step 2: the property’s address and a few optional details
          </p>
          {/* The property's address (owner, December 4 2026): plain required fields like name and phone, no highlighted card */}
          <div className="lps-addr">
            <label className="lps-field">
              <span>Property address</span>
              <input name="address" autoComplete="street-address" value={f.address} onChange={set('address')} placeholder="Street address" maxLength={300} required />
            </label>
            <label className="lps-field">
              <span>ZIP</span>
              <input name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={f.zip} onChange={set('zip')} placeholder="ZIP" required />
            </label>
          </div>
          <fieldset>
            <legend>
              {second.title}
              {multi && <span className="lps-hint"> Choose all that apply</span>} <Optional />
            </legend>
            <div className="lps-chips">
              {second.choices.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={'lps-chip' + ((multi ? roofs.includes(c) : c === pick) ? ' on' : '')}
                  aria-pressed={multi ? roofs.includes(c) : c === pick}
                  onClick={() => (multi ? toggleRoof(c) : setPick(c === pick ? '' : c))}
                >
                  {c}
                </button>
              ))}
            </div>
          </fieldset>
          {urgentNow && (
            <a className="btn btn-plum lps-urgent" href={TEL}>
              <PhoneIcon /> Call now: {PHONE}
            </a>
          )}
          {commercial && (
            <label className="lps-field">
              <span>
                Company or property <Optional />
              </span>
              <input name="organization" autoComplete="organization" value={f.company} onChange={set('company')} maxLength={120} />
            </label>
          )}
          <fieldset>
            <legend>
              Best time to call you? <Optional />
            </legend>
            <div className="lps-chips">
              {CALL_TIMES.map((c) => (
                <button key={c} type="button" className={'lps-chip' + (c === when ? ' on' : '')} aria-pressed={c === when} onClick={() => setWhen(c === when ? '' : c)}>
                  {c}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="lps-field">
            <span>
              Notes <Optional />
            </span>
            <textarea name="notes" rows={2} value={f.notes} onChange={set('notes')} maxLength={1000} placeholder="Anything the roofer should know…" />
          </label>
          {state.error && <p className="lps-error" role="alert">{state.error}</p>}
          <div className="lps-nav">
            <button type="button" className="lps-back" onClick={() => go(0)}>
              <ArrowLeft /> Back
            </button>
            <button className="btn btn-gold" type="submit" disabled={state.status === 'sending'}>
              {state.status === 'sending' ? 'Sending…' : <>{form.button} <ArrowRight /></>}
            </button>
          </div>
          {f.email.trim() && <NewsletterCheck id="lps-news" checked={news} onChange={setNews} className="lps-check" />}
        </form>
      )}

      <ul className="lps-trust">
        {free && <li className="t-free">100% free</li>}
        <li className="t-ok">No obligation</li>
        <li className="t-lock">We never sell your data</li>
      </ul>
      {form.fine && !/^(free and )?no obligation/i.test(form.fine) && <p className="lps-fine">{form.fine}</p>}
      <ContactConsent className="lps-fine lps-consent" />
    </div>
  );
}
