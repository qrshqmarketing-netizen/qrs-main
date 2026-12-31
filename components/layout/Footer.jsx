import Image from 'next/image';
import BbbBadge from '@/components/ui/BbbBadge';
import PreferredSource from '@/components/ui/PreferredSource';
import NewsletterSignup from '@/components/ui/NewsletterSignup';
import T from '@/components/ui/T';
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from '@/components/ui/icons';
import CookieSettingsLink from '@/components/ui/CookieSettingsLink';
import SiteLink from '@/components/ui/SiteLink';
import { FOOTER } from '@/data/navigation';
import { BUSINESS, FOOTER_HOURS, OFFICES, PHONE, SOCIAL, TEL } from '@/data/site';
import CopyrightYear from './CopyrightYear';
import FooterMark from './FooterMark';
import FooterTicker from './FooterTicker';
import HideOnStart from './HideOnStart';
import './Footer.css';

const links = (list) =>
  list.map((link) => (
    <SiteLink href={link.href} prefetch={false} key={link.label}>
      <T>{link.label}</T>
    </SiteLink>
  ));

// The minimal footer (owner, December 28 2026: "adjusted to be minimal but still able to crawl the pages"): how to reach us beside the company links, the
// moving line of services and service areas (FooterTicker.jsx), the offices in one line, the newsletter with our profiles, the large logo (FooterMark.jsx)
// and the small print. Every link is a plain <a> in the page's HTML, and nothing folds on phones (owner, December 31 2026).
// The request page (/start/) and the ad landing pages keep only the small print (HideOnStart).
export default function Footer() {
  return (
    <footer>
      {/* The owner's blue and gold roof ridge fills the footer (December 28 2026); decorative */}
      <HideOnStart>
        <div className="ft-ridge" aria-hidden="true">
          <Image src="/images/footer-gold-ridge.webp" alt="" fill sizes="(max-width: 900px) 1020px, 100vw" quality={75} />
        </div>
      </HideOnStart>
      <div className="container">
        <HideOnStart>
          <div className="ft-top">
            <div className="ft-call">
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
            </div>
            <div className="ft-links">
              {FOOTER.columns.map((col) => (
                <nav className="ft-acc" aria-label={col.title} key={col.title}>
                  <b><T>{col.title}</T></b>
                  <div className="ft-acc-body">{links(col.links)}</div>
                </nav>
              ))}
            </div>
          </div>

          <FooterTicker lists={FOOTER.ticker} />

          <div className="ft-offices">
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

          <div className="ft-more">
            <NewsletterSignup />
            <div className="ft-badges">
              <BbbBadge width={150} className="ft-bbb" />
              <PreferredSource className="ft-pref" />
              <div className="ft-social">
                {SOCIAL.facebook && <a href={SOCIAL.facebook} aria-label="Facebook"><FacebookIcon /></a>}
                {SOCIAL.instagram && <a href={SOCIAL.instagram} aria-label="Instagram"><InstagramIcon /></a>}
                {SOCIAL.linkedin && <a href={SOCIAL.linkedin} aria-label="LinkedIn"><LinkedInIcon /></a>}
                {SOCIAL.youtube && <a href={SOCIAL.youtube} aria-label="YouTube"><YouTubeIcon /></a>}
              </div>
            </div>
          </div>

          <FooterMark />
        </HideOnStart>
        <div className="ft-copy">
          <span>
            <T>Copyright</T> &copy; <CopyrightYear builtYear={new Date().getFullYear()} /> {BUSINESS.legalName}, <T>All Rights Reserved</T>
          </span>
          <span className="ft-license">CSLB Lic # {BUSINESS.license}</span>
          {FOOTER.legal.map((link) => (
            <span key={link.href}>
              <SiteLink href={link.href} prefetch={false} {...(link.newTab && { target: '_blank', rel: 'noopener' })}>
                <T>{link.label}</T>
              </SiteLink>
            </span>
          ))}
          <span>
            <CookieSettingsLink className="ft-cookie" />
          </span>
        </div>
      </div>
    </footer>
  );
}
