// Stylesheet order matters: the map library first, then site-wide styles, then each component's own
// styles (imported inside the components below).
import 'leaflet/dist/leaflet.css';
import './globals.css';
import './dark-theme.css'; // dark theme colors, toggled from the header and saved in local storage
import '@/components/studio/StudioSite.css'; // the studio look for every page (STUDIO_THEME in data/promo.js)
import '@/components/cinema/Cinema.css'; // the projects reel's cinematic look for the sections every page shares (December 9 2026; off while FORMED_THEME)
import '@/components/formed/Formed.css'; // the Formed look on every page but the ad landing pages (December 11 2026; body.fm-site)

import { Google_Sans } from 'next/font/google';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import HideOnLanding from '@/components/layout/HideOnLanding';
import SiteChrome from '@/components/layout/SiteChrome';
import CampaignWelcome from '@/components/widgets/CampaignWelcome';
import CallRailSwap from '@/components/widgets/CallRailSwap';
import PhoneClicks from '@/components/widgets/PhoneClicks';
import ChatGptPixel from '@/components/ui/ChatGptPixel';
import PageTrail from '@/components/widgets/PageTrail';
import ScrollToTop from '@/components/ui/ScrollToTop';
import WebMcpTools from '@/components/widgets/WebMcpTools';
import ScrollDraw from '@/components/ui/ScrollDraw';
import ScrollScenes from '@/components/ui/ScrollScenes';
import CookieNotice from '@/components/widgets/CookieNotice';
import InstantQuoteLoader from '@/components/widgets/InstantQuoteLoader';
import MobileActionBar from '@/components/widgets/MobileActionBar';
import SeasonPromo from '@/components/widgets/SeasonPromo';
import WelcomeModal from '@/components/widgets/WelcomeModal';
import SitePoll from '@/components/widgets/SitePoll';
import { SITE_POLLS, WELCOME_POPUP } from '@/data/welcome';
import RoofAssistant from '@/components/widgets/RoofAssistant';
import RevealSections from '@/components/ui/RevealSections';
import SiteEffects from '@/components/ui/SiteEffects';
import StudioMotion from '@/components/studio/StudioMotion';
import HolidayEffects from '@/components/studio/HolidayEffects';
import HelpfulTitles from '@/components/ui/HelpfulTitles';
import { INSTANT_QUOTE_ENABLED } from '@/data/instantQuote';
import { FORMED_THEME, HOLIDAY_DECOR, PAGE_ENTRANCES, SCROLL_REVEALS, STUDIO_THEME } from '@/data/promo';
import FormedMotion from '@/components/formed/FormedMotion';
import { BUSINESS, CLARITY_ID, GA_ID, GOOGLE_ADS_ACCOUNT_ID, GOOGLE_ADS_ID, HOME_DESCRIPTION, OPENAI_PIXEL_ID, SITE_URL, SITE_VERIFICATION } from '@/data/site';
import { ALLOW_INDEXING, LOAD_TRACKING, openGraphBase, twitterBase } from '@/lib/seo';
import ThemeScript from '@/components/ui/ThemeScript';
import HeadScript from '@/components/ui/HeadScript';
import HtmlLang from '@/components/ui/HtmlLang';
import { callrailSwapScript } from '@/lib/callrail';

// Google Fonts, downloaded at build time and served from this site. Both are variable fonts, so no `weight` list: one file covers every
// weight (the site uses 300-900), and the stylesheet carries only a few font rules instead of dozens.
// Paragraphs, menus, buttons and labels: Open Sans (owner, October 29 2026; it replaces Libre Franklin), a variable Google font.
// Arrows, checks and stars stay in var(--font-glyph): in Open Sans they would pull in two extra font files (see AGENTS.md, Page speed).
// Body, menus, buttons, labels and the smaller headings (h3-h6): Poppins (owner, November 11 2026, the reference agency site's text face; it
// replaced Open Sans). Not a variable font, so the weights in use are listed.
// December 1 2026 (owner: "a better font family for the paragraph content"): paragraphs and all other reading text are Open Sans again (a
// variable font, every weight in one file), the classic sans to pair with the Gilda Display headings; Poppins stays for the menu bar, buttons
// and h3-h6 as --font-ui.
// December 15 2026 (owner: "use the font face from the Gemini.Google.com/about site for headings and paragraphs and menu text and size"):
// Google Sans, the face gemini.google uses (on Google Fonts, SIL OFL; variable 400-700). It replaces Open Sans everywhere.
const bodyFont = Google_Sans({ subsets: ['latin'], variable: '--font-text', display: 'swap' });
// December 15 2026 (owner: "use the last heading font family sitewide, bold/strong"): Poppins, Big Shoulders, Geist Mono and EB Garamond
// are no longer loaded; --font-ui, --font-condensed, --font-fm-mono and --font-brand point at Open Sans (app/globals.css), so every
// word on the site is Open Sans (headings bold). Arrows, checks and stars stay in var(--font-glyph).
// Uppercase condensed display face for every heading (h1–h6 and the hero headline): Big Shoulders, a tall, sturdy, signage-style face
// Headings and the logo's words (owner, October 29 2026): Xmind, the owner's font (SIL Open Font License, app/fonts/Xmind-OFL.txt). The upright
// variable font (every weight in one file), converted from the owner's TTF to WOFF2 (67 KB); served from this site and preloaded like the others.
// November 9 2026 (owner: "use the font family of the headings of bakerroofing.com"): that site's headings are Field Gothic XCondensed, a paid
// Adobe Fonts face locked to its own kit, so the headings here use League Gothic, the closest free extra-condensed gothic (Google Fonts, SIL OFL).
// To use the licensed Field Gothic instead, load it from your own Adobe Fonts kit and point --font-heading at it. Xmind stays in app/fonts, unused.
// h1, h2 and the big numbers: Gilda Display, a classical serif with one weight (owner, November 11 2026, the reference agency site's heading
// face; it replaced League Gothic). Sizes and the header's type are in the last blocks of StudioSite.css and Header.css.
// The Formed look's mono labels, buttons and small details (owner, December 11 2026; components/formed/Formed.css)
// December 15 2026 (owner: "use the same text font family for headings and paragraphs sitewide", after gemini.google): Gilda Display is no
// longer loaded; --font-heading now points at the body font, Open Sans (app/globals.css), so headings and paragraphs share one family.
// Product names inside headings (TotalShield, LeakRescue, SecondLife…): EB Garamond italic, a traditional serif, in normal case (owner,
// November 10 2026; Playfair Display in capitals was tried first). Italic only, not preloaded (needed only where a heading names a product).

// Defaults for every page. A page's own `metadata` export overrides these.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: BUSINESS.legalName, template: `%s | ${BUSINESS.legalName}` },
  description: HOME_DESCRIPTION,
  // Staging and preview copies are kept out of search results (see ALLOW_INDEXING in lib/seo.js)
  robots: ALLOW_INDEXING
    ? { index: true, follow: true, 'max-snippet': -1, 'max-video-preview': -1, 'max-image-preview': 'large' }
    : { index: false, follow: false },
  verification: {
    google: SITE_VERIFICATION.google || undefined,
    other: SITE_VERIFICATION.bing ? { 'msvalidate.01': SITE_VERIFICATION.bing } : undefined,
  },
  // Browser-tab and home-screen icons: the roof mark of the logo (owner, October 20 2026; source assets/originals/qrs-logo-square-2026-10-20.jpg,
  // the gold roofs cut out on transparent, without the words, which can't be read at tab size). WebP first; the .ico and PNGs stay for browsers
  // without WebP icons, and iOS takes the PNG on white. The full logo as WebP is /images/logo/qrs-logo-square.webp.
  icons: {
    icon: [
      { url: '/favicon.webp', type: 'image/webp', sizes: '48x48' },
      { url: '/icon-192.webp', type: 'image/webp', sizes: '192x192' },
      { url: '/icon-512.webp', type: 'image/webp', sizes: '512x512' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: openGraphBase,
  twitter: twitterBase,
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#062d57',
};

// Header, footer and the floating widgets appear on every page
export default async function RootLayout({ children }) {
  // CallRail's number-swap script (lib/callrail.js), production only; null without a key or company
  const callrailSwap = LOAD_TRACKING ? await callrailSwapScript() : null;
  // Google Analytics and the Google Ads tag (one gtag.js), Clarity and CallRail's number swapping (with Analytics), each only if the visitor's cookie
  // choice allows it (lib/consent.js; the key, the old "Got it" key and the Global Privacy Control default must match it). Not id="clarity": an
  // element's id becomes window.clarity, which stops Clarity from starting. Ad storage and ad user data follow the Analytics choice (owner,
  // November 30 2026); ad personalization stays denied (no remarketing).
  // In <head>, before any of the page's code (December 3 2026): it used to be a next/script "afterInteractive", which runs after the page's own
  // effects, so events like the thank-you page's lead conversion were queued ahead of the consent default and the gtag('config') commands, and
  // Google drops an event that comes before its destination's config. Google Ads recorded no conversions ("Conversion tracking setup is
  // incomplete"). Now the setup commands are always first in window.dataLayer; only the gtag.js file itself still loads later.
  const trackingCode = LOAD_TRACKING
    ? `(function(){
  /* Never on the team dashboard (owner, December 14 2026): no Google Analytics, Google Ads, Clarity or CallRail on /admin/ */
  if(/^\\/admin(\\/|$)/.test(location.pathname))return;
  var c=null;
  var gpc=navigator.globalPrivacyControl===true;
  try{c=JSON.parse(localStorage.getItem('qrs-consent'));if(!c&&!gpc&&localStorage.getItem('cookieNoticeOk'))c={analytics:true,clarity:true};}catch(e){}
  function ok(k){return c?c[k]!==false:!gpc;}
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){dataLayer.push(arguments);};
  gtag('consent','default',{analytics_storage:ok('analytics')?'granted':'denied',ad_storage:ok('analytics')?'granted':'denied',ad_user_data:ok('analytics')?'granted':'denied',ad_personalization:'denied'});
  gtag('js',new Date());
  gtag('config','${GA_ID}');
  gtag('config','${GOOGLE_ADS_ID}');
  gtag('config','${GOOGLE_ADS_ACCOUNT_ID}');
  var done={};
  window.__qrsLoadTracking=function(){
    try{c=JSON.parse(localStorage.getItem('qrs-consent'))||c;}catch(e){}
    if(ok('analytics')&&!done.ga){done.ga=1;var g=document.createElement('script');g.async=1;g.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(g);}
    if(${JSON.stringify(Boolean(callrailSwap))}&&ok('analytics')&&!done.cr){done.cr=1;var s=document.createElement('script');s.async=1;s.src=${JSON.stringify(callrailSwap || '')};document.head.appendChild(s);}
    if(ok('clarity')&&!done.cl){done.cl=1;(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");}
  };
  /* The scripts wait for the visitor's first scroll, tap, click or key, or 4 seconds after the page has loaded, whichever comes first (November 5 2026, for speed:
     Google Analytics, the Google Ads tag and Clarity used to start right after load, while the page was still getting ready on a phone). Events queued before then are sent when gtag.js arrives. The idle wait has a 2 s cap (November 19 2026): without one, a page that never goes idle (constant animation) never loaded the tags. */
  function later(){var go=function(){['scroll','pointerdown','keydown','touchstart'].forEach(function(e){removeEventListener(e,go,true)});clearTimeout(t);(window.requestIdleCallback?function(f){requestIdleCallback(f,{timeout:2000})}:setTimeout)(window.__qrsLoadTracking);},t=setTimeout(go,4000);['scroll','pointerdown','keydown','touchstart'].forEach(function(e){addEventListener(e,go,{capture:true,passive:true,once:true})});}
  if(document.readyState==='complete')later();else addEventListener('load',later,{once:true});
})();`
    : '';
  return (
    <html lang="en" className={bodyFont.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* WebMCP origin trial (components/widgets/WebMcpTools.jsx): set NEXT_PUBLIC_WEBMCP_OT_TOKEN to Google's token for this domain */}
        {process.env.NEXT_PUBLIC_WEBMCP_OT_TOKEN && <meta httpEquiv="origin-trial" content={process.env.NEXT_PUBLIC_WEBMCP_OT_TOKEN} />}
        {/* Restore the selected theme before the page paints; ?theme=dark remains available as a preview fallback (components/ui/ThemeScript.jsx). */}
        <ThemeScript />
        {trackingCode && <HeadScript code={trackingCode} />}
      </head>
      {/* Pages show up at once: no heading fade-ups unless PAGE_ENTRANCES is on; the subtle scroll reveals are SCROLL_REVEALS (globals.css) */}
      <body className={[PAGE_ENTRANCES ? '' : 'no-entrance', STUDIO_THEME ? 'studio-site' : '', STUDIO_THEME && FORMED_THEME ? 'fm-site' : ''].filter(Boolean).join(' ') || undefined}>
        {STUDIO_THEME && HOLIDAY_DECOR && <HolidayEffects />}
        <SiteChrome>
          <Header />
          {SCROLL_REVEALS && <RevealSections />}
          {/* Tiles wiping in, items popping, rows sliding and numbers counting up as each group scrolls into view (SiteEffects.jsx) */}
          <SiteEffects />
          <StudioMotion />
          <HelpfulTitles />
          {FORMED_THEME && <FormedMotion />}
        </SiteChrome>
        {children}
        <SiteChrome>
          <Footer />
          <MobileActionBar />
          {/* No chat bubble on the ad landing pages (lib/landing.js) */}
          <HideOnLanding>
            <RoofAssistant />
          </HideOnLanding>
          {INSTANT_QUOTE_ENABLED && <InstantQuoteLoader />}
          <CookieNotice />
          <SeasonPromo />
          {/* "Why I'm here" for first-time visitors and the polls' slide-in card (owner, December 14 2026; counted at /admin/polls/) */}
          {WELCOME_POPUP && <WelcomeModal />}
          {SITE_POLLS && <SitePoll placement="site" />}
          <CampaignWelcome />
          {callrailSwap && <CallRailSwap />}
          <PhoneClicks />
          {/* ChatGPT ads (OpenAI) pixel on every page, so it reads the ad click's oppref where the visitor lands; live site only, Analytics choice */}
          {LOAD_TRACKING && <ChatGptPixel pixelId={OPENAI_PIXEL_ID} />}
          <PageTrail />
          <ScrollToTop />
          <HtmlLang />
          <WebMcpTools />
          <ScrollDraw />
          <ScrollScenes />
        </SiteChrome>
      </body>
    </html>
  );
}
