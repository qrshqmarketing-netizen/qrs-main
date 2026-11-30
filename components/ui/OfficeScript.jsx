'use client';

import { officeScriptCode } from '@/lib/officeHours';

// Sets <html data-office="open|closed"> before the first paint (lib/officeHours.js), so the call and form buttons that depend on the office hours
// never flash the wrong way round. Same pattern as ThemeScript.jsx: a normal inline script from the server, a `text/plain` copy on a client re-render.
const CODE = officeScriptCode();

export default function OfficeScript() {
  return <script suppressHydrationWarning type={typeof window === 'undefined' ? undefined : 'text/plain'} dangerouslySetInnerHTML={{ __html: CODE }} />;
}
