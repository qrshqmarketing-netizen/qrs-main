'use client';

import ContactConsent from '@/components/ui/ContactConsent';
import { CONSENT_VERSION } from '@/data/consent';
import { useState } from 'react';
import { ArrowRight } from '@/components/ui/icons';
import { currentAttribution } from '@/lib/attribution';
import useLang from '@/components/ui/useLang';
import { postLead } from '@/lib/endpoints';
import { rememberChatGptUser } from '@/components/ui/ChatGptPixel';
import { rememberLead, trackLead } from '@/lib/tracking';
import './QuickLeadForm.css';

// A quick request form (name, phone, ZIP; owner, December 16 2026: "minimal and a quick form", so the optional email, the company field and the
// newsletter box are gone) for a page hero. It sends the same fields as the request steps (/start/) to the lead endpoint
// (lib/endpoints.js: /api/lead/ or the Supabase function), so the lead goes to the team's email, the Google Sheet and Supabase, with the page's utm tags;
// then the thank-you page opens (it reports the conversion). service: one of SERVICE_OPTIONS (data/estimateOptions.js); note: what the email's message says.
// `fine`: the line under the button; `askCompany` is still accepted but no longer shows a field.
export default function QuickLeadForm({ title = 'Book your free roof evaluation', text, service = 'Roof inspection / roof check', note, page, leadSource = 'quick_form', button = 'Book My Free Evaluation', fine = 'Free and no obligation. A roofer calls you to schedule.', askCompany = false, source = 'estimate-form' }) {
  const { lang, tr } = useLang(); // Spanish on /es/ (the short home page's form)
  const [f, setF] = useState({ name: '', phone: '', zip: '', website: '' });
  const [state, setState] = useState({ status: 'idle', error: '' });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (state.status === 'sending') return;
    const digits = f.phone.replace(/\D/g, '').length;
    if (f.name.trim().length < 2) return setState({ status: 'idle', error: tr('Please enter your name.') });
    if (digits < 10 || digits > 15) return setState({ status: 'idle', error: tr('Please enter your full phone number, including the area code.') });
    if (f.zip.length !== 5) return setState({ status: 'idle', error: tr('Please enter your 5-digit ZIP code.') });
    setState({ status: 'sending', error: '' });
    try {
      const res = await postLead({
        source,
        consent: CONSENT_VERSION,
        name: f.name.trim(),
        phone: f.phone.trim(),
        email: '',
        zip: f.zip,
        service,
        message: [lang === 'es' && 'Idioma: español (página /es/).', note].filter(Boolean).join(' '),
        website: f.website,
        page: page || window.location.pathname,
        utm: currentAttribution(),
      });
      if (!res.ok) throw new Error(String(res.status));
      await rememberChatGptUser({ phone: f.phone, zip: f.zip }); // hashed, for ChatGPT ads matching
      if (!rememberLead(leadSource)) trackLead(leadSource);
      window.location.assign('/thank-you/');
    } catch {
      setState({ status: 'idle', error: tr('Something went wrong. Please try again, or call us.') });
    }
  }

  return (
    <form className="qlf" onSubmit={submit} noValidate>
      {title && <p className="qlf-title">{title}</p>}
      {text && <p className="qlf-text">{text}</p>}
      <label>
        <span>{tr('Name')}</span>
        <input name="name" autoComplete="name" value={f.name} onChange={set('name')} placeholder={tr('Your name')} required />
      </label>
      <div className="qlf-row">
        <label>
          <span>{tr('Phone')}</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} placeholder="(310) 555-0123" required />
        </label>
        <label>
          <span>{tr('ZIP')}</span>
          <input name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={f.zip} onChange={(e) => setF((v) => ({ ...v, zip: e.target.value.replace(/\D/g, '').slice(0, 5) }))} placeholder="ZIP" required />
        </label>
      </div>
      <label className="qlf-hp" aria-hidden="true">
        <span>{tr('Leave this field empty')}</span>
        <input name="qlf-leave-empty" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" value={f.website} onChange={set('website')} />
      </label>
      {state.error && <p className="qlf-error" role="alert">{state.error}</p>}
      <button className="btn btn-gold" type="submit" disabled={state.status === 'sending'}>
        {state.status === 'sending' ? tr('Sending…') : <>{button} <ArrowRight /></>}
      </button>
      {fine && <p className="qlf-fine">{fine}</p>}
      <ContactConsent className="qlf-fine qlf-consent" />
    </form>
  );
}
