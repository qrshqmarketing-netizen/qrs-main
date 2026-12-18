'use client';

import { useEffect, useState } from 'react';
import { usePathname } from '@/lib/sitePath';
import { LANGS, langOf, langPair, t } from '@/lib/lang';
import { MoonIcon, SunIcon } from '@/components/ui/icons';
import SiteLink from '@/components/ui/SiteLink';

export default function FooterPreferences() {
  const path = usePathname() || '/';
  const lang = langOf(path);
  const other = LANGS[lang === 'es' ? 'en' : 'es'];
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  }, []);

  // Another open tab switched the theme: follow it, so every tab shows the same one (Chrome Modern Web Guidance: storage event)
  useEffect(() => {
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

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    if (nextTheme === 'dark') document.documentElement.dataset.theme = 'dark';
    else document.documentElement.removeAttribute('data-theme');
    try {
      window.localStorage.setItem('qrs-theme', nextTheme);
    } catch {
      // The current page still changes theme when browser storage is unavailable.
    }
    setTheme(nextTheme);
  };

  const dark = theme === 'dark';
  return (
    <div className="ft-preferences">
      <SiteLink href={langPair(path) || other.home} lang={other.code} hrefLang={other.code}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5M12 3.5C9.6 5.9 8.4 8.7 8.4 12s1.2 6.1 3.6 8.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        {other.label}
      </SiteLink>
      <button type="button" onClick={toggleTheme} aria-label={t(lang, dark ? 'Switch to light mode' : 'Switch to dark mode')}>
        {dark ? <SunIcon /> : <MoonIcon />}
        {lang === 'es' ? (dark ? 'Modo claro' : 'Modo oscuro') : (dark ? 'Light mode' : 'Dark mode')}
      </button>
    </div>
  );
}
