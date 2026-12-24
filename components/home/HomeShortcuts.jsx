import SiteLink from '@/components/ui/SiteLink';
import { t } from '@/lib/lang';

export default function HomeShortcuts({ lang = 'en' }) {
  return (
    <nav className="home-shortcuts" aria-label={t(lang, 'Roofing shortcuts')}>
      {[
        ['/free-roof-estimate/', 'Online estimate', 'M4 3h16v18H4z M8 7h8 M8 12h1 M12 12h1 M16 12h1 M8 16h1 M12 16h1 M16 16h1'],
        ['/roof-repair/', 'Roof repair', 'M2 11 12 3l10 8 M5 10v11h14V10 M10 21v-7h4v7'],
        ['/projects/', 'View projects', 'M3 4h18v16H3z M3 17l6-6 5 5 3-3 4 4 M16 8h1v1h-1z'],
        ['/service-areas/', 'Service areas', 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'],
      ].map(([href, label, path]) => (
        <SiteLink key={href} href={href}>
          <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round"><path d={path} pathLength="1" /></svg>
          {t(lang, label)}
        </SiteLink>
      ))}
    </nav>
  );
}
