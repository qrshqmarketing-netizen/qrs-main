import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import './ServiceShortcuts.css';

const services = [
  { href: '/roof-repair/', en: 'Roof repair', es: 'Reparación de techo' },
  { href: '/roof-replacement/', en: 'Roof replacement', es: 'Reemplazo de techo' },
  { href: '/roof-inspection/', en: 'Roof inspection', es: 'Inspección de techo' },
];

export default function ServiceShortcuts({ lang = 'en' }) {
  return (
    <nav className="roof-shortcuts" aria-labelledby="roof-shortcuts-title">
      <p id="roof-shortcuts-title">{lang === 'es' ? '¿Qué necesitas?' : 'What do you need?'}</p>
      {services.map((service) => (
        <SiteLink key={service.href} href={service.href} prefetch={false}>
          {service[lang]}
          <span aria-hidden="true"><ArrowRight /></span>
        </SiteLink>
      ))}
    </nav>
  );
}
