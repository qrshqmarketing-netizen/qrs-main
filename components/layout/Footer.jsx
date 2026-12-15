import Image from 'next/image';
import FooterSwitches from './FooterSwitches';
import { CREDENTIALS_PAGE, CREDENTIALS_PUBLIC } from '@/data/pages/credentials';
import BbbBadge from '@/components/ui/BbbBadge';
import PreferredSource from '@/components/ui/PreferredSource';
import NewsletterSignup from '@/components/ui/NewsletterSignup';
import T from '@/components/ui/T';
import BrandLogo from '@/components/ui/BrandLogo';
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from '@/components/ui/icons';
import CookieSettingsLink from '@/components/ui/CookieSettingsLink';
import SiteLink from '@/components/ui/SiteLink';
import { FOOTER } from '@/data/navigation';
import { BUSINESS, FOOTER_HOURS, OFFICES, PHONE, SOCIAL, TEL } from '@/data/site';
import CopyrightYear from './CopyrightYear';
import FooterWord from './FooterWord';
import HideOnStart from './HideOnStart';
import './Footer.css';

const links = (list) =>
  list.map((link) => (
    <SiteLink href={link.href} prefetch={false} key={link.label}>
      <T>{link.label}</T>
    </SiteLink>
  ));

// Footer laid out after gemini.google (owner, December 15 2026): a centered note line over a hairline, then a brand column (logo, phone, email,
// hours, social icons, BBB seal, preferred source) beside four link columns with quiet headings (Company, Services, Service Areas, Offices),
// the article sign-up, a slim bottom row (the company name, the legal links, the copyright and license), and the large QUALITY word last.
// Solid navy with the faint neighborhood photo, the same in both themes. /start/ keeps only the bottom row (HideOnStart).
export default function Footer() {
  return (
    <>
    {/* The manufacturer badges, a strip right above the footer on every page (owner, December 15 2026; they were in the closing call) */}
    <HideOnStart>
      {CREDENTIALS_PUBLIC && (
        <section className="ft-certs" aria-label="Manufacturer certifications">
          <div className="container">
            <p><T>Certified with the manufacturers we install</T></p>
            <ul>
              {CREDENTIALS_PAGE.manufacturers.items
                .filter((m) => m.logo)
                .map((m) => (
                  <li key={m.id}>
                    <SiteLink href="/credentials/#certifications" prefetch={false} title={m.program ? `${m.name} ${m.program}` : m.name}>
                      <Image src={m.logo} alt={m.program ? `${m.name} ${m.program}` : m.name} width={m.width} height={m.height} sizes="140px" loading="lazy" />
                    </SiteLink>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      )}
    </HideOnStart>
    {/* Light footer, no background photo (owner, December 15 2026) */}
    <footer>
      <div className="container">
        <HideOnStart>
          <p className="ft-note">
            <T>Family-owned</T> · <T>Licensed, bonded & insured</T> · CSLB Lic # {BUSINESS.license} · <T>10-year workmanship warranty (call for details)</T>
          </p>

          <div className="ft-grid">
            <div className="ft-col ft-brand">
              <BrandLogo variant="adaptive" />
              <a className="ft-phone" href={TEL}>{PHONE}</a>
              <a className="ft-email" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              <dl className="ft-hours">
                {FOOTER_HOURS.map(([day, time]) => (
                  <div key={day}>
                    <dt><T>{day}</T></dt>
                    <dd><T>{time}</T></dd>
                  </div>
                ))}
              </dl>
              <div className="ft-social">
                {SOCIAL.facebook && <a href={SOCIAL.facebook} aria-label="Facebook"><FacebookIcon /></a>}
                {SOCIAL.instagram && <a href={SOCIAL.instagram} aria-label="Instagram"><InstagramIcon /></a>}
                {SOCIAL.linkedin && <a href={SOCIAL.linkedin} aria-label="LinkedIn"><LinkedInIcon /></a>}
                {SOCIAL.youtube && <a href={SOCIAL.youtube} aria-label="YouTube"><YouTubeIcon /></a>}
              </div>
              <BbbBadge width={200} className="ft-bbb" />
              <PreferredSource className="ft-pref" />
            </div>
            {FOOTER.columns
              .filter((col) => col.title !== 'Contact') /* the phone, Contact Us and Free Estimate live in the brand column and the header */
              .map((col) => (
                <nav className="ft-col" aria-label={col.title} key={col.title}>
                  <h3><T>{col.title}</T></h3>
                  {links(col.links)}
                  {col.title === 'Company' && (
                    <SiteLink href="/contact-us/" prefetch={false}>
                      <T>Contact Us</T>
                    </SiteLink>
                  )}
                </nav>
              ))}
            <div className="ft-col ft-offices">
              <h3><T>Offices</T></h3>
              {OFFICES.map((office) => (
                <address key={office.name}>
                  <b><T>{office.name}</T></b>
                  {office.address.street}
                  <br />
                  {office.address.city}, {office.address.region} {office.address.postalCode}
                  {office.phone && (
                    <>
                      <br />
                      <a href={office.tel}>{office.phone}</a>
                    </>
                  )}
                </address>
              ))}
            </div>
          </div>

          <NewsletterSignup />
        </HideOnStart>
        <div className="ft-copy">
          <div className="ft-legal">
            <b className="ft-co">{BUSINESS.legalName}</b>
            {FOOTER.legal.map((link) => (
              <SiteLink href={link.href} prefetch={false} key={link.href} {...(link.newTab && { target: '_blank', rel: 'noopener' })}>
                <T>{link.label}</T>
              </SiteLink>
            ))}
            <CookieSettingsLink className="ft-cookie" />
          </div>
          <FooterSwitches />
          <p className="ft-rights">
            <T>Copyright</T> &copy; <CopyrightYear builtYear={new Date().getFullYear()} />, <T>All Rights Reserved</T>
            <span className="ft-license">CSLB Lic # {BUSINESS.license}</span>
          </p>
        </div>
        <HideOnStart>
          {/* The brand word, large, across the bottom: each letter slides up when it scrolls into view */}
          <FooterWord />
        </HideOnStart>
      </div>
    </footer>
    </>
  );
}
