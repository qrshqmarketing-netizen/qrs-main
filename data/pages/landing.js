// Paid-ad landing pages (Facebook and Google Ads; owner, October 19 2026): /lp/residential/, /lp/commercial/, /lp/emergency/ and the El Niño page
// (/el-nino-roof-check/), all on one template (components/landing/LandingPage.jsx). Each page is a hero with the request form in it, then proof,
// the three steps, reviews, recent work, a few FAQs and a closing call. No menu, chat, quote tab or pop-up on these pages (lib/landing.js).
//
// Message match: the ad's tags pick the headline and the form's service from the `variants` below, matched against utm_term (the Google Ads
// keyword, {keyword}), then utm_content, then utm_campaign (lower case). Only text written here is ever shown, never words from the address.
// Recommended tags:
//   Google Ads (final URL suffix): utm_source=google&utm_medium=cpc&utm_campaign={campaignname}&utm_term={keyword}&utm_content={creative}
//   Facebook (URL parameters):     utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}
// e.g. /lp/residential/?utm_source=google&utm_medium=cpc&utm_campaign=roof-repair&utm_term=roof+leak+repair
//
// Copy rules (AGENTS.md): only claims the site already makes. Homes: a free roofer-led drone evaluation, written scope and price before any work,
// 10-year workmanship warranty (call for details), licensed, bonded and insured, CSLB number, Google review count. Commercial: a roofer-led roof
// survey (never called free), written scope and price, permits pulled. No prices, no response times, no guarantees.
import { BUSINESS, GOOGLE_REVIEWS } from '@/data/site';
import { PROMO_LANDING_PATH } from '@/data/promo';

const license = `CSLB #${BUSINESS.license}`;
const reviews = `${GOOGLE_REVIEWS.count} Google reviews`;

export const LANDING_PAGES = {
  residential: {
    path: '/lp/residential/',
    name: 'residential',
    metaTitle: 'Free Roof Evaluation in Los Angeles & Orange County',
    metaDescription: 'Book a free roofer-led roof evaluation in Los Angeles and Orange County: drone footage, photos and a written scope and price before any work.',
    image: '/images/home-services-residential-shingle-drone-view.webp',
    imageAlt: 'Drone view of a finished shingle roof on a Los Angeles home',
    eyebrow: 'For Los Angeles & Orange County homeowners',
    // The H1 is the offer (December 3 2026: uppercase, the offer word in gold between *stars*); `heading` is the ad's message-match line under it
    offer: 'Get a *Free* Roof Estimate',
    heading: 'Get an honest look at your roof, free.',
    sub: 'A licensed roofer inspects your roof with drone footage, shows you photos of what we find and gives you a written scope and price before any work. No pressure.',
    service: 'Roof inspection / roof check',
    // The hero's step form (LandingStepper.jsx). Step 1: what they need (one tap; the ad's service is picked already); step 2: `second`
    // ('roof': roof type, 'property': property type, 'urgency': is water coming in) and the ZIP; step 3: name and phone. `service` is what
    // /api/lead accepts (SERVICE_OPTIONS); the label goes in the message.
    stepper: {
      needs: [
        { label: 'Roof repair or leak', service: 'Roof repair', tags: ['repair', 'tile'] },
        { label: 'Roof replacement', service: 'Roof replacement', tags: ['replacement', 'shingle'] },
        { label: 'Free roof evaluation', service: 'Roof inspection / roof check', tags: ['inspection', 'default'] },
        { label: 'Tile lift & relay', service: 'Tile lift & relay', tags: ['tile-relay'] },
        { label: '$199 Roof Check (tune-up)', service: 'Roof maintenance plan', tags: ['roof-check'] },
        { label: 'Not sure yet', service: 'Not sure yet' },
      ],
      second: 'roof',
    },
    // One Google review in the hero, word for word (data/reviews.js; … marks a cut)
    quote: { name: 'Noam Nahori', text: 'The crew arrived on time every day, kept the property clean, and finished the project exactly as promised.' },
    variants: [
      { match: /leak|repair|fix|damage|storm|wind|emergency|drip/, heading: 'Roof leak? Get it found and fixed at the source.', sub: 'A roofer traces where the water is really getting in, shows you photos of the problem and gives you a written scope and price before any repair.', service: 'Roof repair', tag: 'repair', offer: 'Roof Leak? *Free* Repair Estimate' },
      { match: /replac|new.?roof|re.?roof|install|tear.?off/, heading: 'Planning a new roof? Get a written price first.', sub: 'A roofer looks at your roof first, then you get a written scope and price for the whole job before any work, from a licensed, bonded and insured contractor.', service: 'Roof replacement', tag: 'replacement', offer: '*Free* Roof Replacement Estimate' },
      { match: /lift|relay|re-?lay|underlay/, heading: 'Keep your tiles. Replace what’s underneath.', sub: 'A tile lift & relay keeps your sound roof tiles and replaces the worn underlayment below. A roofer looks first and you get a written price before any work.', service: 'Tile lift & relay', tag: 'tile-relay', offer: '*Free* Tile Lift & Relay Estimate' },
      { match: /tile|clay|spanish/, heading: 'Tile roof problems? Talk to a roofer first.', sub: 'A roofer inspects your tile roof with drone footage, shows you photos of cracked tiles and worn underlayment, and gives you a written scope and price.', service: 'Roof repair', tag: 'tile', offer: '*Free* Tile Roof Estimate' },
      { match: /flat|torch|membrane|tpo|low.?slope/, heading: 'Flat roof trouble? Get a roofer’s honest look.', sub: 'A roofer checks the drainage, seams and flashing, shows you photos of what we find and gives you a written scope and price before any work.', service: 'Flat roofing', tag: 'flat', offer: '*Free* Flat Roof Estimate' },
      { match: /shingle|asphalt/, heading: 'Shingle roof repair and replacement, done right.', sub: 'A roofer inspects your shingles, flashing and vents with drone footage, then you get a written scope and price before any work.', service: 'Shingle roofing', tag: 'shingle', offer: '*Free* Shingle Roof Estimate' },
      // The optional $199 Roof Check (data/offers.js, data/faqs.js): a tune-up visit that seals the vents, pipes and flashings, credited toward the job
      // if you go ahead, paid after the visit with no deposit. Never called an inspection. Only for tune-up / sealing / maintenance ads.
      { match: /tune|seal|maint|199/, offer: 'The *$199* Roof Check', heading: 'A roof tune-up before the rain.', sub: 'One visit where a roofer seals the vents, pipes and flashings. Pay after the visit, no deposit, and the $199 is credited toward the job if you go ahead with a repair or replacement.', service: 'Roof maintenance plan', tag: 'roof-check', form: { title: 'Book your $199 Roof Check', button: 'Book My Roof Check', fine: 'No deposit: you pay after the visit. Prefer the free evaluation? Just tell the roofer.' } },
      { match: /inspect|check|evaluat|estimate|quote/, heading: 'Book your free roof evaluation.', sub: 'A licensed roofer inspects your roof with drone footage, shows you photos of what we find and gives you a written scope and price before any work.', service: 'Roof inspection / roof check', tag: 'inspection', offer: '*Free* Drone Roof Evaluation' },
    ],
    points: ['Free roofer-led drone evaluation', 'Written price before any work', '10-year workmanship warranty (call for details)', license],
    proof: [reviews, 'Licensed, bonded & insured', 'Family-owned, local crews'],
    form: { title: 'Get your free roof estimate', text: 'Leave your details and a roofer will call you to schedule it.', button: 'Get My Free Estimate', fine: 'Free and no obligation. A roofer calls you to schedule.' },
    // "What we do": plain cards, no links (nothing on the page leads away from the form); wording from the service pages and home cards
    services: [
      { title: 'Roof repair', text: 'Leaks traced to the source and repaired, with clear photos and a written scope.' },
      { title: 'Roof replacement', text: 'Complete shingle and tile replacements, built from the deck up.' },
      { title: 'Tile lift & relay', text: 'Keep your sound roof tiles while the worn underlayment below is replaced.' },
      { title: 'Flat roofing', text: 'Flat roof systems planned around drainage, seams and lasting protection.' },
      { title: 'Roof inspections', text: 'A roofer-led inspection with photos, plain-English findings and a clear next step.' },
      { title: '*RoofRevive* roof tune-ups', text: 'One focused visit to fix a short list of small issues before they turn into leaks, plus maintenance plans with seasonal visits.' },
    ],
    steps: [
      { title: 'A roofer looks first', text: 'A trained in-house roofer inspects your roof, with drone footage of the areas of concern, and shows you photos of what we find.' },
      { title: 'You get it in writing', text: 'A written scope and price before any work starts: repair, monitor, maintain or replace. No pressure and no mystery pricing.' },
      { title: 'Clean work that’s backed', text: 'We pull the permits, protect your landscaping and sweep for nails every day. Installs carry a 10-year workmanship warranty (call for details).' },
    ],
    faqs: { from: 'home', questions: ['Is the roof evaluation free', 'Will I know the price', 'Do you offer financing', 'What kind of warranty', 'Do you work with insurance', 'How soon can someone'] },
    reviewsHeading: 'What homeowners say after the job',
    closing: { heading: 'Know where your roof stands.', text: 'A roofer looks first, the price is in writing, and the work is backed.' },
  },

  commercial: {
    path: '/lp/commercial/',
    name: 'commercial',
    metaTitle: 'Commercial Roofing in Los Angeles & Orange County',
    metaDescription: 'Commercial roofing in Los Angeles and Orange County: a roofer-led roof survey, a written scope and price, permits pulled and work planned around your building.',
    // The finished warehouse roof seen from above (owner, October 19 2026: a complete roof with no debris). The photo is drawn a third taller than
    // the hero and anchored at the top (.lp-commercial .lp-hero-photo in Landing.css), so the loading area along its bottom edge stays out of frame
    image: '/images/recent-work-commercial-flat-roof-drone-view.webp',
    imageAlt: 'Drone view from above of a finished white flat roof on a warehouse',
    eyebrow: 'For property managers, owners & HOA boards',
    offer: 'Commercial Roof Survey & *Written Price*',
    heading: 'Commercial roofing that keeps your building running.',
    sub: 'A roofer surveys your roof, documents it with photos and gives you a written scope and price, with the work planned around your tenants and operations.',
    service: 'Commercial or HOA roofing',
    stepper: {
      needs: [
        { label: 'Leak or repair', service: 'Commercial or HOA roofing', tags: ['repair'] },
        { label: 'Roof replacement', service: 'Commercial or HOA roofing', tags: ['replacement'] },
        { label: 'Flat / TPO roof', service: 'Commercial or HOA roofing', tags: ['flat'] },
        { label: 'Roof survey or maintenance', service: 'Commercial or HOA roofing', tags: ['survey', 'hoa'] },
      ],
      second: 'property',
    },
    quote: { name: 'Stella Ink LA', text: 'He kept us updated, answered all our questions, and made sure everything went smoothly.' },
    variants: [
      { match: /leak|repair|fix|damage|storm|emergency/, heading: 'Commercial roof leak? Find it and fix it at the source.', sub: 'A roofer traces the leak, documents it with photos and gives you a written scope and price, so your property manager or building engineer knows exactly what’s being fixed.', tag: 'repair', offer: 'Commercial Leak? *Written Repair Price*' },
      { match: /replac|re.?roof|new.?roof|install|tear.?off/, heading: 'Commercial roof replacement, planned around your building.', sub: 'A roofer-led roof survey, a written scope and price, permits pulled and the work scheduled around your tenants and operations.', tag: 'replacement', offer: 'Commercial Re-Roof, *Priced in Writing*' },
      { match: /tpo|single.?ply|membrane|flat|torch|built.?up/, heading: 'Flat and TPO roofing for commercial buildings.', sub: 'A roofer surveys the membrane, seams, drains and flashing, documents it with photos and gives you a written scope and price.', tag: 'flat', offer: 'Flat & TPO Roofs, *Priced in Writing*' },
      { match: /hoa|multi.?family|apartment|condo|property.?manag|association/, heading: 'Roofing for HOAs and multi-family buildings.', sub: 'Roof inspections, clear written scopes and planning support for community boards, with photo-documented reports boards and managers can review.', tag: 'hoa', offer: 'HOA Roofing, *Written Scope & Price*' },
      { match: /maint|inspect|survey|check/, heading: 'Know the condition of your commercial roof.', sub: 'A roofer-led roof survey with photos and a written scope, so you can plan repairs and budgets with the facts in front of you.', tag: 'survey', offer: 'Commercial *Roof Survey*' },
    ],
    points: ['Roofer-led roof survey', 'Written scope and price before any work', 'Permits pulled', license],
    proof: [reviews, 'Licensed, bonded & insured', '12 crews, 4 offices'],
    form: { title: 'Request a roof survey', text: 'Leave your details and a roofer will call you to plan the survey.', button: 'Request My Roof Survey', fine: 'No obligation. A roofer calls you to schedule.', askCompany: true },
    services: [
      { title: 'Commercial roof repair', text: 'A roofer traces the leak to its source; you get a written scope and price, and photos of the problem and the finished repair.' },
      { title: 'Commercial roof replacement', text: 'A survey of the whole roof first, a system matched to the building, and the work done section by section so your doors stay open.' },
      { title: 'TPO roofing', text: 'A white single-ply membrane with hot-air welded seams, recommended only when it fits the roof.' },
      { title: 'Flat & low-slope roofing', text: 'Flat roof systems planned around drainage, seams and rooftop equipment.' },
      { title: 'Maintenance & inspections', text: 'A photo-documented baseline, visits that catch problems while they’re small, and a photo report every visit.' },
      { title: 'HOA & multi-family roofing', text: 'Roof inspections, clear written scopes and planning support for community boards and managers.' },
    ],
    steps: [
      { title: 'A roof survey first', text: 'A roofer walks the roof, documents what we find with photos and talks it through with your property manager or building engineer.' },
      { title: 'A written scope and price', text: 'You get the scope and price in writing before any work, so owners and boards can review and approve it.' },
      { title: 'Work planned around you', text: 'We pull the permits, schedule the work around your tenants and operations, and keep the site clean every day.' },
    ],
    faqs: { from: '/commercial-roofing/', count: 5 },
    reviewsHeading: 'What clients say after the job',
    closing: { heading: 'Get the facts about your roof.', text: 'A roofer-led survey, a written scope and price, and work planned around your building.' },
  },

  // Emergency roof repair and tarping (owner, November 5 2026): for emergency, storm damage, leak and tarp ads. Calling comes first (`callFirst`:
  // a plum call button in the hero and first in the closing call). Facts from /roof-repair/emergency/ only: emergency calls taken on weekdays and
  // weekends outside office hours, a roofer assesses and photographs the damage, a tarp or other temporary protection when it's needed, then a
  // permanent repair with a written scope and price, photos you can share with your insurance company. No response time, no price, never "free".
  emergency: {
    path: '/lp/emergency/',
    name: 'emergency',
    callFirst: true,
    metaTitle: 'Emergency Roof Repair & Roof Tarping in Los Angeles',
    metaDescription: 'Emergency roof repair and roof tarping in Los Angeles and Orange County: a roofer assesses the damage, tarps it when needed and gives you a written price.',
    image: '/images/emergency-roof-repair-hero.webp',
    imageAlt: 'A roofer reviewing storm damage with homeowners beside a blue roof tarp',
    eyebrow: 'Emergency roof repair · Los Angeles & Orange County',
    offer: 'Emergency Roof Repair & *Tarping*',
    heading: 'Roof leaking? Call now. We tarp it and fix it.',
    sub: 'A roofer assesses and photographs the damage and puts a tarp in place when it’s needed to stop more water getting in. Then the permanent repair, priced in writing first.',
    service: 'Roof repair',
    stepper: {
      needs: [
        { label: 'Active roof leak', service: 'Roof repair', tags: ['leak'] },
        { label: 'Storm or wind damage', service: 'Roof repair', tags: ['storm'] },
        { label: 'I need a roof tarp', service: 'Roof repair', tags: ['tarp'] },
        { label: 'Photos for insurance', service: 'Roof repair', tags: ['insurance'] },
      ],
      second: 'urgency',
    },
    quote: { name: 'Cynthia Pina', text: 'He was available immediately to inspect the roof…' },
    variants: [
      { match: /tarp|cover|temporar/, heading: 'Emergency roof tarping, then a proper repair.', sub: 'When the permanent repair has to wait, we cover the damaged area with a tarp to limit further water damage. Then a roofer gives you a written scope and price for the real fix.', tag: 'tarp', offer: 'Emergency Roof *Tarping*' },
      { match: /storm|wind|hail|tree|branch|santa ana/, heading: 'Storm damage to your roof? Call now.', sub: 'A roofer inspects the damaged area and the roof around it, photographs everything, adds a tarp when it’s needed and gives you a written price for the permanent repair.', tag: 'storm', offer: 'Storm-Damaged Roof? *Call Now*' },
      { match: /leak|drip|water|ceiling/, heading: 'Water coming through the ceiling? Call now.', sub: 'Move belongings away from the leak and call us. A roofer traces where the water is getting in, tarps it when needed and gives you a written price for the repair.', tag: 'leak', offer: 'Roof Leaking? *Call Now*' },
      { match: /insur|claim|adjuster/, heading: 'Storm damage and an insurance claim? Start with photos.', sub: 'A roofer documents the damage with photos and a written scope and price you can share with your insurance company, and tarps the roof when it’s needed.', tag: 'insurance', offer: 'Storm Damage? *Insurance-Ready Photos*' },
    ],
    points: ['Emergency calls after hours & weekends', 'Tarps when needed to stop more damage', 'Photos you can share with your insurance', license],
    proof: [reviews, 'Licensed, bonded & insured', 'Family-owned, local crews'],
    form: { title: 'Request emergency roof help', text: 'Can’t call right now? Leave your details and a roofer will call you back.', button: 'Get Emergency Help', fine: 'If water is coming in now, calling is fastest.' },
    services: [
      { title: 'Emergency roof repair', text: 'A roofer assesses the damage, follows the water’s path and photographs everything, including what you can’t see from the ground.' },
      { title: 'Roof tarping', text: 'When the permanent repair has to wait, a tarp or other temporary protection over the damaged area limits further water damage.' },
      { title: 'Storm & wind damage', text: 'Missing, lifted or broken shingles and tiles, torn flashings, damaged roof edges and branches on the roof.' },
      { title: 'Sudden roof leaks', text: 'Split pipe boots, flashings that let go and leaf-packed valleys, traced to the source and fixed.' },
      { title: 'Insurance-ready photos', text: 'A written scope and price with the photos, ready to share with your insurance company.' },
      { title: 'The permanent repair', text: 'Priced in writing first, finished with a nail sweep, a tidy clean-up and photos of the completed work.' },
    ],
    steps: [
      { title: 'You call. A roofer comes out.', text: 'Tell us what happened and what you’re seeing inside and out. Our field techs take emergency calls on weekdays and weekends outside regular office hours.' },
      { title: 'Stop the water now.', text: 'The roofer assesses and photographs the damage and, when the permanent repair has to wait, covers the damaged area with a tarp.' },
      { title: 'Fix it properly next.', text: 'You get a written scope and price with the photos before the permanent repair starts, ready to share with your insurance company.' },
    ],
    faqs: { from: '/roof-repair/emergency/', questions: ['Can you come out after hours', 'Do you tarp roofs', 'Should I climb up', 'Do you work with my insurance', 'What if a leak starts'] },
    reviewsHeading: 'What homeowners say after the job',
    closing: { heading: 'Water coming in? Don’t wait.', text: 'Stay off the roof, move belongings away from the leak and call us. A roofer assesses the damage and tarps it when it’s needed.' },
  },

  'el-nino': {
    path: PROMO_LANDING_PATH,
    name: 'el-nino',
    metaTitle: 'Free El Niño Roof Inspection in Los Angeles & Orange County',
    metaDescription: 'Book a free El Niño roof inspection in Los Angeles and Orange County: a roofer-led drone evaluation, photos and a written scope before any work.',
    image: '/images/season-promo-storm-over-los-angeles.webp',
    imageAlt: 'Storm clouds rolling over the Los Angeles skyline',
    storm: true,
    // More urgent (owner, November 12 2026): the storms are close, so the page says so and asks for the booking now. No invented deadline, scarcity or
    // response time: only what the site already says (the forecast, the free evaluation, a roofer who calls to schedule).
    alert: true, // a pulsing dot in front of the eyebrow
    eyebrow: 'Storm alert: El Niño rain is on the way',
    offer: '*Free* El Niño Roof Evaluation',
    heading: 'El Niño storms are coming. Is your roof ready?',
    sub: 'Forecasters expect a very strong El Niño this winter, and the first big storm tests every weak spot on your roof at once. Book your free roofer-led evaluation now and find them before the rain does.',
    service: 'Roof inspection / roof check',
    stepper: {
      needs: [
        { label: 'Free roof evaluation', service: 'Roof inspection / roof check' },
        { label: 'Fix a leak or weak spot', service: 'Roof repair' },
        { label: 'Replace an old roof', service: 'Roof replacement' },
        { label: 'Not sure yet', service: 'Not sure yet' },
      ],
      second: 'roof',
    },
    quote: { name: 'Samuel Mcilwee', text: 'The crew showed up on time, explained everything clearly, and the quality of the work was outstanding.' },
    variants: [
      { match: /leak|repair|fix|damage|storm/, heading: 'Fix the weak spots before the storms find them.', sub: 'The first big El Niño storm tests every weak spot at once. Book now and a roofer finds where water could get in, shows you photos and gives you a written scope and price for any repair.', service: 'Roof repair', tag: 'repair', offer: 'Fix the Weak Spots: *Free* Roof Evaluation' },
      { match: /replac|new.?roof|re.?roof/, heading: 'Will your old roof make it through El Niño?', sub: 'Don’t find out in the first big storm. Book now and a roofer looks at your whole roof with drone footage and tells you plainly whether it needs repair, maintenance or replacement, with a written price.', service: 'Roof replacement', tag: 'replacement', offer: 'Will Your Roof Make It? *Free* Evaluation' },
    ],
    points: ['Free roofer-led drone evaluation, booked now', 'Weak spots found before the first big storm', 'Written scope and price before any work', license],
    proof: [reviews, 'Licensed, bonded & insured', 'Family-owned, local crews'],
    form: { title: 'Get your roof checked before the storms', text: 'Leave your details now and a roofer will call you to schedule your free evaluation.', button: 'Book My Free Evaluation Now', fine: 'Free and no obligation. A roofer calls you to schedule.' },
    steps: [
      { title: 'A roofer looks first', text: 'A trained in-house roofer checks your whole roof with drone footage, before the storms arrive.' },
      { title: 'Photos and plain English', text: 'You see what we find, explained plainly, with a clear next step: repair, monitor, maintain or replace.' },
      { title: 'A written price, no pressure', text: 'Any work comes with a written scope and price first. You decide with the facts in front of you.' },
    ],
    faqs: { from: 'home', questions: ['Is the roof evaluation free', 'How soon can someone', 'Will I know the price', 'Do you work with insurance', 'What kind of warranty'] },
    reviewsHeading: 'What homeowners say after the job',
    closing: { heading: 'The storms won’t wait. Neither should your roof.', text: 'Book your free roof evaluation now and know where your roof stands before the rain starts.' },
  },
};

// The variant for the ad that sent the visitor (or the page's default): { heading, sub, service, tag }
export function pickVariant(page, params = {}) {
  const base = { offer: page.offer, heading: page.heading, sub: page.sub, service: page.service, tag: 'default', form: {} };
  for (const key of ['utm_term', 'utm_content', 'utm_campaign']) {
    const value = String(Array.isArray(params[key]) ? params[key][0] : params[key] || '').toLowerCase().replace(/[+_]/g, ' ');
    if (!value) continue;
    const hit = page.variants.find((v) => v.match.test(value));
    if (hit) return { ...base, ...hit, service: hit.service || page.service, form: hit.form || {} };
  }
  return base;
}
