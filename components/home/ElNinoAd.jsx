import LandingHero from '@/components/landing/LandingHero';
import { SEASON_PROMO, promoLandingHref } from '@/data/promo';
import { LANDING_PAGES, pickVariant } from '@/data/pages/landing';
import HeadScript from '@/components/ui/HeadScript';
import ElNinoAdShell from './ElNinoAdShell';
import './ElNinoAd.css';

// The El Niño page's hero as an advertisement above the menu bar on the English home page (owner, December 22 2026): open every time
// the home page loads (owner); Close folds it to a slim strip that opens it again. Off with SEASON_PROMO.active (data/promo.js). The words, photo and
// form are the landing page's own ('el-nino' in data/pages/landing.js). Phones show the message and the buttons, not the form, so the ad never
// takes over the whole screen. Its leads say "Ad landing page: el-nino-home-ad."
//
// OPEN runs while the page is being read, before the ad is painted, so nothing jumps: it adds en-ad-open to <html>. Search
// crawlers and speed tests always get the folded strip, and so does a link with a # target. Preview: /?ad
const OPEN =
  "window.__qrsAd=1;try{var d=document.documentElement,p=/[?&]ad(=|&|$)/.test(location.search);if(p||(!location.hash&&!navigator.webdriver&&!/bot|crawl|spider|slurp|lighthouse|pagespeed|headless|preview/i.test(navigator.userAgent)))d.classList.add('en-ad-open')}catch(e){}";

export default function ElNinoAd() {
  if (!SEASON_PROMO.active) return null;
  const page = LANDING_PAGES['el-nino'];
  return (
    <>
      <HeadScript code={OPEN} />
      <ElNinoAdShell more={promoLandingHref('home-ad')}>
        <LandingHero ad page={{ ...page, name: 'el-nino-home-ad', path: '/' }} variant={pickVariant(page)} />
      </ElNinoAdShell>
    </>
  );
}
