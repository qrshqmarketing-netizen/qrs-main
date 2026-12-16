'use client';

import { CONSENT_TEXT } from '@/data/consent';
import useLang from '@/components/ui/useLang';

// The consent line under every lead form (data/consent.js; the form also sends CONSENT_VERSION with the lead). Spanish on /es/ pages.
export default function ContactConsent({ className = 'form-note' }) {
  const { tr } = useLang();
  return (
    <p className={className}>
      {tr(CONSENT_TEXT)} <a href="/privacy-policy/">{tr('Privacy Policy')}</a> {tr('and')} <a href="/terms-and-conditions/">{tr('Terms & Conditions')}</a>.
    </p>
  );
}
