// The "Why I'm here" welcome pop-up for first-time visitors (owner, December 14 2026; components/widgets/WelcomeModal.jsx). Each choice is a
// link to the page that answers it; clicks, closes and views are saved in Supabase (site_events, lib/polls.js) and counted at /admin/polls/.
// The ids are what gets saved: keep them when you reword a label.
export const WELCOME_CHOICES = [
  { id: 'emergency', label: 'Emergency', line: 'Water is coming in right now', href: '/roof-repair/emergency/', icon: 'bolt' },
  { id: 'repair', label: 'Repair', line: 'A leak, damage or wear to fix', href: '/roof-repair/', icon: 'wrench' },
  { id: 'replace', label: 'Replace', line: 'My roof is near the end', href: '/roof-replacement/', icon: 'home' },
  { id: 'inspect', label: 'Inspect', line: 'I want to know how it’s doing', href: '/roof-inspection/', icon: 'search' },
];

export const WELCOME_COPY = {
  kicker: 'Welcome to QRS',
  heading: 'Why are you here today?',
  text: 'Pick one and we’ll take you to the right place.',
  skip: 'Just looking around',
};

// Seconds on the first page before it opens, and pages where it never opens (any page under each address).
// Emergencies and forms come first; the ad landing pages, /start/ and the thank-you page have one job already.
export const WELCOME_DELAY_MS = 6000;
export const WELCOME_EXCLUDE = ['/admin', '/es/', '/start/', '/lp/', '/thank-you/', '/el-nino-roof-check/', '/free-roof-estimate/', '/roof-repair/emergency/', '/search/', '/subscribe/', '/unsubscribe/'];

// The events the site may save (app/api/track): anything else is refused
export const WELCOME_EVENTS = ['welcome_shown', 'welcome_click', 'welcome_dismiss'];

// On/off switches (owner, December 15 2026: on again in the morning, paused again in the afternoon). True brings back the pop-up (app/layout.js) and the poll cards
// (app/layout.js for the floating card, components/templates/BlogPost.jsx for the article card). The Polls dashboard keeps working either way.
export const WELCOME_POPUP = false;
export const SITE_POLLS = false;
