'use client';

import ContactConsent from '@/components/ui/ContactConsent';
import { CONSENT_VERSION } from '@/data/consent';
import { useRef, useState } from 'react';
import { ArrowRight } from '@/components/ui/icons';
import { PHONE } from '@/data/site';
import { currentAttribution } from '@/lib/attribution';
import { postLead } from '@/lib/endpoints';
import { rememberChatGptUser } from '@/components/ui/ChatGptPixel';
import { rememberLead, trackEvent, trackLead } from '@/lib/tracking';

// The ad landing pages' hero form: one quick step (owner, December 16 2026: "minimal and a quick form"; it replaces the two-step form of
// December 3-4 with the need chips, email, address, roof type, best time and notes). Name, phone and ZIP, then the button. What the visitor
// needs comes from the ad that sent them: the stepper option whose `tags` match the variant (or the variant's service), named in the message,
// so the team still knows repair, replacement, tile, flat or survey. Under it: "100% free" (only where the offer is free: never the commercial
// survey or the $199 Roof Check), "No obligation", "We never sell your data", and the calls-and-texts consent line. Sends to the lead endpoint
// (source 'landing-page', the visit's utm tags and click ID), then opens /thank-you/, which reports the conversion with lp_name and lp_variant.
// GA4: lp_form_start (first keystroke), then generate_lead on the thank-you page.
export default function LandingStepper({ page, variant, free = false }) {
  const cfg = page.stepper || { needs: [] };
  const form = { ...page.form, ...variant.form };
  const pre = cfg.needs.findIndex((n) => n.tags?.includes(variant.tag));
  const preIndex = pre >= 0 ? pre : cfg.needs.findIndex((n) => n.service === variant.service);
  const need = cfg.needs[preIndex];
  const [f, setF] = useState({ name: '', phone: '', zip: '', website: '' });
  const [state, setState] = useState({ status: 'idle', error: '' });
  const started = useRef(false);
  const lp = { lp_name: page.name, lp_variant: variant.tag };

  const set = (k) => (e) => {
    if (!started.current) {
      started.current = true;
      trackEvent('lp_form_start', lp);
    }
    setF((v) => ({ ...v, [k]: k === 'zip' ? e.target.value.replace(/\D/g, '').slice(0, 5) : e.target.value }));
  };

  async function submit(e) {
    e.preventDefault();
    if (state.status === 'sending') return;
    const digits = f.phone.replace(/\D/g, '').length;
    if (f.name.trim().length < 2) return setState({ status: 'idle', error: 'Please enter your name.' });
    if (digits < 10 || digits > 15) return setState({ status: 'idle', error: 'Please enter your full phone number, including the area code.' });
    if (f.zip.length !== 5) return setState({ status: 'idle', error: 'Please enter your 5-digit ZIP code.' });
    setState({ status: 'sending', error: '' });
    const needLabel = need?.label || 'Not said';
    try {
      const res = await postLead({
        source: 'landing-page',
        consent: CONSENT_VERSION,
        name: f.name.trim(),
        phone: f.phone.trim(),
        email: '',
        zip: f.zip,
        service: need?.service || variant.service || page.service,
        message: [`Ad landing page: ${page.name}${variant.tag !== 'default' ? ` (${variant.tag})` : ''}.`, need && `Needs: ${need.label}`].filter(Boolean).join('\n'),
        website: f.website,
        page: page.path,
        utm: currentAttribution(),
      });
      if (!res.ok) throw new Error(String(res.status));
      const extra = { ...lp, lp_need: needLabel };
      await rememberChatGptUser({ phone: f.phone, zip: f.zip }); // hashed, for ChatGPT ads matching
      if (!rememberLead(`lp_${page.name}`, extra)) trackLead(`lp_${page.name}`, extra);
      window.location.assign('/thank-you/');
    } catch {
      setState({ status: 'idle', error: `Something went wrong. Please try again, or call us at ${PHONE}.` });
    }
  }

  return (
    <div className="lps lps-quick">
      <div className="lps-head">
        <p className="lps-title">{form.title}</p>
        <p className="lps-time">Takes about 15 seconds</p>
      </div>
      <form className="lps-step" method="post" onSubmit={submit} noValidate>
        <label className="lps-field">
          <span>Name</span>
          <input name="name" autoComplete="name" value={f.name} onChange={set('name')} placeholder="Your name" required />
        </label>
        <div className="lps-addr">
          <label className="lps-field">
            <span>Phone</span>
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} placeholder="(310) 555-0123" required />
          </label>
          <label className="lps-field">
            <span>ZIP</span>
            <input name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={f.zip} onChange={set('zip')} placeholder="ZIP" required />
          </label>
        </div>
        <label className="lps-hp" aria-hidden="true">
          <span>Leave this field empty</span>
          <input name="lps-leave-empty" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" value={f.website} onChange={set('website')} />
        </label>
        {state.error && <p className="lps-error" role="alert">{state.error}</p>}
        <button className="btn btn-gold lps-go" type="submit" disabled={state.status === 'sending'}>
          {state.status === 'sending' ? 'Sending…' : <>{form.button} <ArrowRight /></>}
        </button>
      </form>
      <ul className="lps-trust">
        {free && <li className="t-free">100% free</li>}
        <li className="t-ok">No obligation</li>
        <li className="t-lock">We never sell your data</li>
      </ul>
      <ContactConsent className="lps-fine lps-consent" />
    </div>
  );
}
