// A call-to-action box under the intro of the articles people read while a roof is leaking (owner, December 2 2026, from a Search Console
// review: the leak and storm articles rank on page 1 but readers rarely went on to the emergency repair page or the online estimate).
// Kept here, not in the article text, so the live copies in Supabase need no sync. Only facts the emergency page already states:
// emergency calls after hours and on weekends, tarps when the permanent repair has to wait, photos for the insurer. No response time.
// The third link opens the step-by-step form with "repair" chosen (the online estimate prices new roofs, not repairs, so it isn't used here).
const LEAK = 'leak';
const STORM = 'storm';

export const POST_CALLOUTS = {
  'temporary-roof-repair-options': LEAK,
  'first-hour-active-roof-leak': LEAK,
  'how-to-find-a-roof-leak': LEAK,
  'how-to-stop-a-leaking-roof-now': LEAK,
  'stop-a-roof-leak': LEAK,
  'small-roof-leak-big-problem': LEAK,
  'protect-your-home-during-a-roof-leak': LEAK,
  'roof-leak-source': LEAK,
  'how-to-trace-a-roof-leak-in-the-attic': LEAK,
  'how-to-read-a-ceiling-stain': LEAK,
  'roof-insurance-claims-california': STORM,
  'roof-storm-damage-signs': STORM,
  'hail-damage-vs-normal-wear': STORM,
};

export const CALLOUT_COPY = {
  [LEAK]: {
    heading: 'Roof leaking right now?',
    text: 'We take emergency calls after hours and on weekends, and cover the damaged area with a tarp when the permanent repair has to wait. Not an emergency? Book a free roof evaluation and get the repair price in writing.',
  },
  [STORM]: {
    heading: 'Roof damaged in a storm?',
    text: 'We take emergency calls after hours and on weekends, tarp the damage when the repair has to wait and photograph it for your insurer. Not an emergency? Book a free roof evaluation and get the repair price in writing.',
  },
};
