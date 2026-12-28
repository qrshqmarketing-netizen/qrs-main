'use client';

import SiteLink from '@/components/ui/SiteLink';
import { PhoneIcon } from '@/components/ui/icons';
import { BUSINESS, PHONE, TEL } from '@/data/site';
import { isFocusPath } from '@/lib/landing';
import { langOf, t } from '@/lib/lang';
import { usePathname } from '@/lib/sitePath';
import './FooterCta.css';

// The one closing call to action, on every page (owner, December 28 2026: "a compact cta above the footer on all pages but it blends into the footer …
// gold background and no fluff"): one line, the main button and a call link (the number itself is the first thing in the footer below) on flat gold (no
// gradient: the owner turned a gold-to-blue fade down the same day), in the footer's own margins and blue. It replaced the big navy
// closing section (FinalCta) each page used to have. Not on the focus pages (lib/landing.js), whose form is the page.
const FORM = '#roof-check';
const HOME = { text: 'Need a roofer?', label: 'Free Estimate', href: FORM };
const SURVEY = { text: 'Have a roof to look after?', label: 'Request a Roof Survey', href: FORM }; // never called free
const PAGES = [
  [/^\/careers\//, { text: 'Want to join the crew?', label: 'Email Us Your Info', href: `mailto:${BUSINESS.email}` }],
  [/^\/contractors\//, { text: 'Need a roofing crew?', label: 'Start a Conversation', href: FORM }],
  [/^\/thank-you\//, { text: 'Anything to add?' }], // the request is already in: just the phone
  [/^(\/es)?\/commercial-roofing\/|\/hoa-multi-family\//, SURVEY],
];

export default function FooterCta() {
  const path = usePathname() || '/';
  if (isFocusPath(path)) return null;
  const T = (text) => t(langOf(path), text);
  const { text, label, href } = PAGES.find(([test]) => test.test(path))?.[1] || HOME;
  return (
    <aside className="ft-cta" aria-label={T('Contact us')}>
      <div className="container ft-cta-in">
        <p className="ft-cta-line">{T(text)}</p>
        <div className="ft-cta-acts">
          {label && (
            <SiteLink className="btn ft-cta-main" href={href}>
              {T(label)}
            </SiteLink>
          )}
          <a className="ft-cta-call" href={TEL} aria-label={T('Call {phone}').replace('{phone}', PHONE)}>
            <PhoneIcon />
            {T('Call now')}
          </a>
        </div>
      </div>
    </aside>
  );
}
