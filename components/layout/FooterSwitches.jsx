'use client';

import { useEffect, useState } from 'react';
import { usePathname } from '@/lib/sitePath';
import SiteLink from '@/components/ui/SiteLink';
import { MoonIcon, SunIcon } from '@/components/ui/icons';
import { LANGS, langOf, langPair } from '@/lib/lang';

// The language and light/dark switches, in the footer's bottom row (owner, December 15 2026: moved out of the menu bar). The theme is
// remembered in localStorage `qrs-theme` (read before paint by ThemeScript) and follows other open tabs.
export default function FooterSwitches() {
  const pathname = usePathname() || '';
  const lang = langOf(pathname);
  const pair = langPair(pathname);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    const onStorage = (e) => {
      if (e.key !== 'qrs-theme') return;
      const next = e.newValue === 'dark' ? 'dark' : 'light';
      if (next === 'dark') document.documentElement.dataset.theme = 'dark';
      else document.documentElement.removeAttribute('data-theme');
      setTheme(next);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    if (next === 'dark') document.documentElement.dataset.theme = 'dark';
    else document.documentElement.removeAttribute('data-theme');
    try {
      window.localStorage.setItem('qrs-theme', next);
    } catch {
      // The page still changes theme when storage is unavailable
    }
    setTheme(next);
  };

  const other = lang === 'es' ? 'en' : 'es';
  const es = lang === 'es';
  return (
    <div className="ft-switches">
      {pair && (
        <SiteLink className="ft-switch" href={pair} hrefLang={LANGS[other].code} lang={LANGS[other].code}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5M12 3.5C9.6 5.9 8.4 8.7 8.4 12s1.2 6.1 3.6 8.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          {es ? 'English' : 'Español'}
        </SiteLink>
      )}
      <button type="button" className="ft-switch" onClick={toggle} aria-pressed={theme === 'dark'}>
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        {theme === 'dark' ? (es ? 'Modo claro' : 'Light mode') : es ? 'Modo oscuro' : 'Dark mode'}
      </button>
    </div>
  );
}
