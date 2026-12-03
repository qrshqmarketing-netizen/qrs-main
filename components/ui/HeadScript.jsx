'use client';

// An inline script the server puts in <head>, so it runs before any of the page's own code (same pattern as ThemeScript.jsx: when React builds
// the head again in the browser, the copy is marked `text/plain`, which the browser never runs and React doesn't warn about).
export default function HeadScript({ code }) {
  return <script suppressHydrationWarning type={typeof window === 'undefined' ? undefined : 'text/plain'} dangerouslySetInnerHTML={{ __html: code }} />;
}
