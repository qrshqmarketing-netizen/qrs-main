'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, PhoneIcon } from '@/components/ui/icons';
import NewsletterCheck from '@/components/ui/NewsletterCheck';
import { ROOFS } from '@/data/start';
import { PHONE, TEL } from '@/data/site';
import { currentAttribution } from '@/lib/attribution';
import { postLead } from '@/lib/endpoints';
import { subscribeNewsletter } from '@/lib/subscribeClient';
import { rememberLead, trackEvent, trackLead } from '@/lib/tracking';

// The ad landing pages' hero form (December 3 2026; it replaces QuickLeadForm there): three short steps in the white card, so the first ask is one
// tap instead of a block of fields.
//  1. What they need (page.stepper.needs): the ad's choice is picked already (`tags` holds the variant tags it answers), a tap moves on.
//  2. `second`: the roof type (homes), the property type (commercial) or whether water is coming in now (emergency; "yes" shows the call button),
//     plus the ZIP.
//  3. Name, phone (required), email (optional), company (commercial). Sends to the lead endpoint like QuickLeadForm (source 'landing-page', the
//     answers in the message, the visit's utm tags and click ID), then opens /thank-you/, which reports the conversion with lp_name and lp_variant.
// Funnel events for GA4: lp_form_start (the first answer), lp_form_step (each step reached), then generate_lead on the thank-you page.
const PROPERTY_TYPES = ['Commercial building', 'HOA or condo association', 'Apartments / multi-family', 'Industrial or warehouse'];
const COMMUNITY = ['HOA or condo association', 'Apartment building', 'Townhome community', 'Mixed-use building'];
const URGENT = ['Yes, water is coming in now', 'No, but it needs attention soon'];
const SECOND = {
  roof: { title: 'What kind of roof is it?', choices: ROOFS.map((r) => r.label) },
  property: { title: 'What kind of property?', choices: PROPERTY_TYPES },
  community: { title: 'What kind of property?', choices: COMMUNITY },
  urgency: { title: 'Is water coming in right now?', choices: URGENT },
};
const STEP_NAMES = ['need', 'details', 'contact'];

export default function LandingStepper({ page, variant }) {
  const cfg = page.stepper;
  const second = SECOND[cfg.second];
  const form = { ...page.form, ...variant.form };
  const pre = cfg.needs.findIndex((n) => n.tags?.includes(variant.tag));
  const preIndex = pre >= 0 ? pre : cfg.needs.findIndex((n) => n.service === variant.service);
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState(preIndex);
  const [pick, setPick] = useState('');
  const [f, setF] = useState({ zip: '', name: '', phone: '', email: '', company: '', website: '' });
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

  function chooseNeed(i) {
    start();
    setNeed(i);
    setTimeout(() => go(1), 160); // the pick is seen before the next step
  }

  function nextFromDetails(e) {
    e.preventDefault();
    if (!pick) return setState({ status: 'idle', error: `Please choose one: ${second.title.toLowerCase()}` });
    if (f.zip.length !== 5) return setState({ status: 'idle', error: 'Please enter your 5-digit ZIP code.' });
    go(2);
  }

  async function submit(e) {
    e.preventDefault();
    if (state.status === 'sending') return;
    const digits = f.phone.replace(/\D/g, '').length;
    if (f.name.trim().length < 2) return setState({ status: 'idle', error: 'Please enter your name.' });
    if (digits < 10 || digits > 15) return setState({ status: 'idle', error: 'Please enter your full phone number, including the area code.' });
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) return setState({ status: 'idle', error: 'Please check your email address, or leave it empty.' });
    setState({ status: 'sending', error: '' });
    const chosen = cfg.needs[need] || { label: 'Not sure yet', service: variant.service };
    const roof = cfg.second === 'roof' ? ROOFS.find((r) => r.label === pick)?.value || '' : '';
    try {
      const res = await postLead({
        source: 'landing-page',
        name: f.name.trim(),
        phone: f.phone.trim(),
        email: f.email.trim(),
        zip: f.zip,
        service: chosen.service,
        roofType: roof,
        message: [
          `Ad landing page: ${page.name}${variant.tag !== 'default' ? ` (${variant.tag})` : ''}.`,
          `Needs: ${chosen.label}`,
          (cfg.second === 'property' || cfg.second === 'community') && `Property: ${pick}`,
          cfg.second === 'urgency' && `Water coming in now: ${pick.startsWith('Yes') ? 'yes' : 'no'}`,
          page.form.askCompany && f.company.trim() && `Company / property: ${f.company.trim().slice(0, 120)}`,
        ].filter(Boolean).join('\n'),
        website: f.website,
        page: page.path,
        utm: currentAttribution(),
      });
      if (!res.ok) throw new Error(String(res.status));
      if (news && f.email.trim()) subscribeNewsletter({ email: f.email, name: f.name, source: 'landing-page' }, { keepalive: true }).catch(() => {});
      const extra = { ...lp, lp_need: chosen.label };
      if (!rememberLead(`lp_${page.name}`, extra)) trackLead(`lp_${page.name}`, extra);
      window.location.assign('/thank-you/');
    } catch {
      setState({ status: 'idle', error: `Something went wrong. Please try again, or call us at ${PHONE}.` });
    }
  }

  const urgentNow = cfg.second === 'urgency' && pick.startsWith('Yes');

  return (
    <div className="lps" data-step={step + 1}>
      <div className="lps-head">
        <p className="lps-title">{form.title}</p>
        <div className="lps-progress" aria-hidden="true">
          {STEP_NAMES.map((n, i) => (
            <span key={n} className={i <= step ? 'on' : ''} />
          ))}
        </div>
        <p className="lps-count">
          Step {step + 1} of 3{step === 2 ? ': last step' : ''}
        </p>
      </div>

      {step === 0 && (
        <fieldset className="lps-step">
          <legend ref={title} tabIndex={-1}>What do you need?</legend>
          <div className="lps-tiles">
            {cfg.needs.map((n, i) => (
              <button key={n.label} type="button" className={'lps-tile' + (i === need ? ' on' : '')} aria-pressed={i === need} onClick={() => chooseNeed(i)}>
                {n.label}
                <ArrowRight />
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <form className="lps-step" onSubmit={nextFromDetails} noValidate>
          <fieldset>
            <legend ref={title} tabIndex={-1}>{second.title}</legend>
            <div className={'lps-chips' + (second.choices.length > 4 ? '' : ' two')}>
              {second.choices.map((c) => (
                <button key={c} type="button" className={'lps-chip' + (c === pick ? ' on' : '')} aria-pressed={c === pick} onClick={() => { start(); setPick(c); setState({ status: 'idle', error: '' }); }}>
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
          <label className="lps-field">
            <span>ZIP code of the property</span>
            <input name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={f.zip} onChange={set('zip')} placeholder="e.g. 90065" />
          </label>
          {state.error && <p className="lps-error" role="alert">{state.error}</p>}
          <div className="lps-nav">
            <button type="button" className="lps-back" onClick={() => go(0)}>
              <ArrowLeft /> Back
            </button>
            <button className="btn btn-gold" type="submit">
              Next <ArrowRight />
            </button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form className="lps-step" onSubmit={submit} noValidate>
          <p className="lps-q" ref={title} tabIndex={-1}>Where should the roofer call you?</p>
          <label className="lps-field">
            <span>Name</span>
            <input name="name" autoComplete="name" value={f.name} onChange={set('name')} required />
          </label>
          <label className="lps-field">
            <span>Phone</span>
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} required />
          </label>
          <label className="lps-field">
            <span>
              Email <small>(optional)</small>
            </span>
            <input name="email" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set('email')} />
          </label>
          {page.form.askCompany && (
            <label className="lps-field">
              <span>
                Company or property <small>(optional)</small>
              </span>
              <input name="organization" autoComplete="organization" value={f.company} onChange={set('company')} maxLength={120} />
            </label>
          )}
          <label className="lps-hp" aria-hidden="true">
            <span>Leave this field empty</span>
            <input name="lps-leave-empty" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" value={f.website} onChange={set('website')} />
          </label>
          {state.error && <p className="lps-error" role="alert">{state.error}</p>}
          <div className="lps-nav">
            <button type="button" className="lps-back" onClick={() => go(1)}>
              <ArrowLeft /> Back
            </button>
            <button className="btn btn-gold" type="submit" disabled={state.status === 'sending'}>
              {state.status === 'sending' ? 'Sending…' : <>{form.button} <ArrowRight /></>}
            </button>
          </div>
          <NewsletterCheck id="lps-news" checked={news} onChange={setNews} className="lps-check" />
        </form>
      )}

      {form.fine && <p className="lps-fine">{form.fine}</p>}
    </div>
  );
}
