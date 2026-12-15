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
    callNote: 'Roofer-led roof survey · Licensed, bonded & insured',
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
    callNote: 'Emergency calls after hours & weekends · Licensed, bonded & insured',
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
    // Hero background (owner, December 4 2026): a homeowner looking up at a storm-damaged shingle roof, dark clouds over downtown Los Angeles
    image: '/images/el-nino-storm-hero-homeowner-los-angeles.webp',
    imageAlt: 'A homeowner looking up at storm-damaged shingles as dark El Niño rain clouds roll over downtown Los Angeles',
    storm: true,
    // El Niño is here (owner, December 4 2026: say it has arrived, never that it's coming). More urgent (owner, November 12 2026): the storms are close, so the page says so and asks for the booking now. No invented deadline, scarcity or
    // response time: only what the site already says (the forecast, the free evaluation, a roofer who calls to schedule).
    alert: true, // a pulsing dot in front of the eyebrow
    eyebrow: 'Storm alert: El Niño is here',
    offer: '*Free* El Niño Roof Evaluation',
    heading: 'El Niño is here. Is your roof ready?',
    sub: 'El Niño is here, and every big storm tests every weak spot on your roof at once. Book your free roofer-led evaluation now and find them before the next rain does.',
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
      { match: /leak|repair|fix|damage|storm/, heading: 'Fix the weak spots before the next storm finds them.', sub: 'El Niño is here, and every big storm tests every weak spot at once. Book now and a roofer finds where water could get in, shows you photos and gives you a written scope and price for any repair.', service: 'Roof repair', tag: 'repair', offer: 'Fix the Weak Spots: *Free* Roof Evaluation' },
      { match: /replac|new.?roof|re.?roof/, heading: 'Will your old roof make it through El Niño?', sub: 'Don’t find out in the next big storm. Book now and a roofer looks at your whole roof with drone footage and tells you plainly whether it needs repair, maintenance or replacement, with a written price.', service: 'Roof replacement', tag: 'replacement', offer: 'Will Your Roof Make It? *Free* Evaluation' },
    ],
    points: ['Free roofer-led drone evaluation, booked now', 'Weak spots found before the next big storm', 'Written scope and price before any work', license],
    proof: [reviews, 'Licensed, bonded & insured', 'Family-owned, local crews'],
    form: { title: 'Get your roof checked before the next storm', text: 'Leave your details now and a roofer will call you to schedule your free evaluation.', button: 'Book My Free Evaluation Now', fine: 'Free and no obligation. A roofer calls you to schedule.' },
    steps: [
      { title: 'A roofer looks first', text: 'A trained in-house roofer checks your whole roof with drone footage, before the next storm.' },
      { title: 'Photos and plain English', text: 'You see what we find, explained plainly, with a clear next step: repair, monitor, maintain or replace.' },
      { title: 'A written price, no pressure', text: 'Any work comes with a written scope and price first. You decide with the facts in front of you.' },
    ],
    faqs: { from: 'home', questions: ['Is the roof evaluation free', 'How soon can someone', 'Will I know the price', 'Do you work with insurance', 'What kind of warranty'] },
    reviewsHeading: 'What homeowners say after the job',
    // Under the reviews: the storm response film (sound on, plays when pressed), then four steps to take now. No response times, no prices;
    // step 4's button calls. Film swapped December 9 2026 (owner): a real storm call on December 1 in the canyons above Westlake Village
    // (road closures, a mudslide, the roof tarped by our roofer Santos, the leak stopped), 1:32.
    video: {
      heading: 'What a storm response looks like',
      text: 'December 1: the storm closed the roads into the canyons, a mudslide came down near the house, and our roofer still got there, covered the roof and stopped the leak.',
      title: 'QRS storm response in the hills above Westlake Village: covering a leaking roof during the December 1 storm',
      poster: '/images/el-nino-storm-response-v2-poster.webp',
      sources: [
        { src: '/videos/el-nino-storm-response-v2.webm', type: 'video/webm' },
        { src: '/videos/el-nino-storm-response-v2-h264.mp4', type: 'video/mp4' },
      ],
    },
    nowSteps: {
      heading: 'El Niño is here: 4 steps to take now',
      text: 'A few minutes now can save you a ceiling later.',
      steps: [
        { title: 'Look at your roof from the ground', text: 'Walk around the house and look for missing, lifted or cracked shingles or tiles, bent flashing and branches or leaves piled in the valleys. Use binoculars or your phone’s zoom, and stay off the roof, especially when it’s wet.' },
        { title: 'Check inside after every rain', text: 'Look at your ceilings, around skylights and chimneys, and in the attic if you can reach it safely. A new stain, a damp spot or a musty smell is often the first sign of a leak.' },
        { title: 'Get ready for a leak', text: 'Keep a bucket, towels and plastic sheeting where you can find them. If water comes in, move valuables away, catch the drip and photograph the damage for your insurance.' },
        { title: 'Call QRS', text: 'Book your free roof evaluation now and a roofer finds the weak spots before the next storm does. Water already coming in? Call us: we take emergency calls after hours and on weekends.', call: true },
      ],
    },
    closing: { heading: 'El Niño is here. Don’t wait for the next storm.', text: 'Book your free roof evaluation now and know where your roof stands before the next rain.' },
  },
};

// Topic and county pages (owner, December 3 2026): /lp/tile-roofing/, /lp/flat-roofing/, /lp/hoa-apartment-roofing/, and one page per county for
// county-targeted ads (/lp/los-angeles/, /lp/orange-county/, /lp/riverside/, /lp/san-bernardino/). Same template and rules as above: only claims the
// site already makes, a free roofer-led evaluation for homes, a roofer-led roof survey (never called free) for HOA and apartment properties.
// `work` picks the recent work photos (LandingPage.jsx workFor): a roof type, the multi-family jobs, or a county's own projects first.
const RES = LANDING_PAGES.residential;
const homeNeeds = [
  ...RES.stepper.needs.filter((n) => n.label !== 'Not sure yet'),
  { label: 'HOA, apartment or commercial', service: 'Commercial or HOA roofing' },
  { label: 'Not sure yet', service: 'Not sure yet' },
];
const tileFaq = { from: '/residential-roofing/tile-roofing/', count: 5 };

Object.assign(LANDING_PAGES, {
  'tile-roofing': {
    path: '/lp/tile-roofing/',
    name: 'tile-roofing',
    metaTitle: 'Free Tile Roof Estimate in Los Angeles & Orange County',
    metaDescription: 'Tile roof repair, lift & relay and replacement: a roofer inspects your clay or concrete tile roof and gives you a written scope and price before any work.',
    image: '/images/tile-roof-replacement-drone-view.webp',
    imageAlt: 'Drone view of a finished clay tile roof',
    eyebrow: 'Clay, concrete & slate tile roofs',
    offer: '*Free* Tile Roof Estimate',
    heading: 'The tiles often outlast what’s underneath.',
    sub: 'A roofer inspects your tile roof with drone footage, shows you photos of cracked or slipped tiles and the underlayment below, and tells you plainly whether it needs a repair, a lift & relay or a new tile roof, with a written price first.',
    service: 'Roof inspection / roof check',
    stepper: {
      needs: [
        { label: 'Broken tiles or a leak', service: 'Roof repair', tags: ['repair'] },
        { label: 'Tile lift & relay', service: 'Tile lift & relay', tags: ['tile-relay'] },
        { label: 'New tile roof', service: 'Roof replacement', tags: ['replacement'] },
        { label: 'Free tile roof evaluation', service: 'Roof inspection / roof check', tags: ['default', 'inspection'] },
        { label: 'Not sure yet', service: 'Not sure yet' },
      ],
      second: 'roof',
    },
    quote: { name: 'Angel', text: 'I appreciated the patience in answering our concerns about materials and warranty.' },
    variants: [
      { match: /lift|relay|re-?lay|underlay|re-?paper|reset/, heading: 'Keep your tiles. Replace what’s underneath.', sub: 'A tile lift & relay keeps your sound roof tiles and replaces the worn underlayment below. A roofer looks first and you get a written price before any work.', service: 'Tile lift & relay', tag: 'tile-relay', offer: '*Free* Tile Lift & Relay Estimate' },
      { match: /leak|repair|fix|crack|broken|slip|damage/, heading: 'Broken or slipped tiles? Fix them with the closest match.', sub: 'A roofer traces the leak, replaces broken tiles with the closest match and checks the underlayment below, with photos and a written price before any repair.', service: 'Roof repair', tag: 'repair', offer: '*Free* Tile Roof Repair Estimate' },
      { match: /replac|new.?roof|re.?roof|install/, heading: 'A new tile roof, built from the deck up.', sub: 'A roofer looks at your roof first, then you get a written scope and price for the whole tile roof before any work, from a licensed, bonded and insured contractor.', service: 'Roof replacement', tag: 'replacement', offer: '*Free* Tile Roof Replacement Estimate' },
      { match: /inspect|check|evaluat|estimate|quote/, heading: 'Book your free tile roof evaluation.', sub: 'A licensed roofer inspects your tile roof with drone footage, shows you photos of what we find and gives you a written scope and price before any work.', tag: 'inspection', offer: '*Free* Tile Roof Evaluation' },
    ],
    points: ['Free roofer-led drone evaluation', 'Written price before any work', '10-year workmanship warranty (call for details)', license],
    proof: [reviews, 'Licensed, bonded & insured', 'Family-owned, local crews'],
    form: { title: 'Get your free tile roof estimate', text: 'Leave your details and a roofer will call you to schedule it.', button: 'Get My Free Estimate', fine: 'Free and no obligation. A roofer calls you to schedule.' },
    services: [
      { title: 'Tile roof repair', text: 'Leaks traced to the source, broken tiles replaced with the closest match and the underlayment below checked.' },
      { title: 'Tile lift & relay', text: 'Keep your sound roof tiles while the worn underlayment below is replaced, then the same tiles go back on.' },
      { title: 'Tile roof replacement', text: 'A complete new tile roof, built from the deck up with new underlayment, battens and flashings.' },
      { title: 'Clay & concrete tile', text: 'Barrel, S tile and flat concrete profiles, repaired and replaced to match the roof you have.' },
      { title: 'Slate tile', text: 'Slate is heavy, so the framing is reviewed before a slate roof goes on.' },
      { title: 'Roof inspections', text: 'A roofer-led inspection with photos, plain-English findings and a clear next step.' },
    ],
    steps: RES.steps,
    faqs: tileFaq,
    reviewsHeading: 'What homeowners say after the job',
    work: { match: /tile/i },
    workSub: 'Tile roofs first, then our newest work.',
    closing: { heading: 'Know what’s under your tiles.', text: 'A roofer looks first, the price is in writing, and the work is backed.' },
  },

  'flat-roofing': {
    path: '/lp/flat-roofing/',
    name: 'flat-roofing',
    metaTitle: 'Free Flat Roof Estimate in Los Angeles & Orange County',
    metaDescription: 'Flat roof repair and replacement: a roofer checks the drainage, seams and flashing and gives you a written scope and price before any work.',
    image: '/images/flat-roof-replacement-white-cap-sheet-tile-coping-drone-view.webp',
    imageAlt: 'Drone view of a finished white flat roof with clay tile coping',
    eyebrow: 'Flat & low-slope roofs on homes',
    offer: '*Free* Flat Roof Estimate',
    heading: 'A flat roof still has to drain.',
    sub: 'A roofer checks the drainage, seams and flashing with drone footage, shows you photos of what we find and gives you a written scope and price before any work: a repair or a new flat roof.',
    service: 'Flat roofing',
    stepper: {
      needs: [
        { label: 'Leak or ponding water', service: 'Flat roofing', tags: ['repair'] },
        { label: 'New flat roof', service: 'Flat roofing', tags: ['replacement', 'torch', 'cool'] },
        { label: 'Free flat roof evaluation', service: 'Roof inspection / roof check', tags: ['default', 'inspection'] },
        { label: 'Not sure yet', service: 'Not sure yet' },
      ],
      second: 'roof',
    },
    quote: { name: 'Liron Yosef', text: '…the whole project went so smoothly and professionally, the place was cleaned up completely.' },
    variants: [
      { match: /leak|repair|fix|pond|blister|crack|damage/, heading: 'Flat roof leaking? Find the opening, not just the stain.', sub: 'Water travels under a flat roof before it shows inside. A roofer traces it to the opening, shows you photos and gives you a written price before any repair.', tag: 'repair', offer: '*Free* Flat Roof Repair Estimate' },
      { match: /torch|modified|bitumen|cap.?sheet/, heading: 'Torch-down flat roofs, done at the seams and edges.', sub: 'A base sheet and a cap sheet fused into one surface, after a full tear-off. A roofer looks first and you get a written price before any work.', tag: 'torch', offer: '*Free* Torch-Down Roof Estimate' },
      { match: /cool|white|reflect/, heading: 'A white cap sheet that reflects the sun.', sub: 'A roofer checks your flat roof first, then you get a written scope and price for a new roof with a reflective white cap sheet.', tag: 'cool', offer: '*Free* Cool Flat Roof Estimate' },
      { match: /replac|new.?roof|re.?roof|install|tear.?off/, heading: 'A new flat roof, sloped to drain.', sub: 'Torn off to the deck, damaged deck replaced, and a new roof built so water leaves it. A written scope and price before any work.', tag: 'replacement', offer: '*Free* Flat Roof Replacement Estimate' },
    ],
    points: ['Free roofer-led drone evaluation', 'Written price before any work', '10-year workmanship warranty (call for details)', license],
    proof: [reviews, 'Licensed, bonded & insured', 'Family-owned, local crews'],
    form: { title: 'Get your free flat roof estimate', text: 'Leave your details and a roofer will call you to schedule it.', button: 'Get My Free Estimate', fine: 'Free and no obligation. A roofer calls you to schedule.' },
    services: [
      { title: 'Flat roof repair', text: 'The leak traced to the opening, which is often far from the stain inside, then repaired with photos of the fix.' },
      { title: 'Flat roof replacement', text: 'Torn off to the deck, damaged deck replaced and a new roof built to drain.' },
      { title: 'Torch-down roofing', text: 'A base sheet and a cap sheet fused with heat, or a self-adhered system where a flame is the wrong tool.' },
      { title: 'Cool roof cap sheets', text: 'A white, reflective cap sheet on the new flat roof.' },
      { title: 'Drains, scuppers & parapets', text: 'Flashed and detailed so the water leaves the roof.' },
      { title: 'Roof inspections', text: 'A roofer-led inspection with photos, plain-English findings and a clear next step.' },
    ],
    steps: RES.steps,
    faqs: { from: '/residential-roofing/flat-roofing/', count: 5 },
    reviewsHeading: 'What homeowners say after the job',
    work: { match: /flat|torch/i },
    workSub: 'Flat roofs first, then our newest work.',
    closing: { heading: 'Make sure your flat roof drains.', text: 'A roofer looks first, the price is in writing, and the work is backed.' },
  },

  'hoa-apartment-roofing': {
    path: '/lp/hoa-apartment-roofing/',
    name: 'hoa-apartment-roofing',
    metaTitle: 'HOA & Apartment Roofing in Los Angeles & Orange County',
    metaDescription: 'HOA, condo and apartment roofing: a roofer-led survey of every building, a written scope and price per building or phase, and work phased around residents.',
    image: '/images/shingle-roof-care-multi-family.webp',
    imageAlt: 'Aerial view of a multi-family property with a shingle roof',
    callNote: 'Roofer-led roof survey · Licensed, bonded & insured',
    eyebrow: 'For HOA boards, property managers & owners',
    offer: 'HOA & Apartment Roofs, *Priced in Writing*',
    heading: 'A report your board can take into a meeting.',
    sub: 'A roofer inspects every building, carport and common-area roof, photographs it and gives you a written scope and price for each building or phase before any work.',
    service: 'Commercial or HOA roofing',
    stepper: {
      needs: [
        { label: 'Leak or repair', service: 'Commercial or HOA roofing', tags: ['repair'] },
        { label: 'Replace one or more roofs', service: 'Commercial or HOA roofing', tags: ['replacement'] },
        { label: 'Roof survey for the board', service: 'Commercial or HOA roofing', tags: ['default', 'hoa', 'survey'] },
        { label: 'Phased plan or reserve budget', service: 'Commercial or HOA roofing', tags: ['reserve'] },
        { label: 'Apartment building roof', service: 'Commercial or HOA roofing', tags: ['apartment'] },
      ],
      second: 'community',
    },
    quote: { name: 'Stella Ink LA', text: 'He kept us updated, answered all our questions, and made sure everything went smoothly.' },
    variants: [
      { match: /leak|repair|fix|damage|storm/, heading: 'A leak over a unit? Find it and fix it at the source.', sub: 'A roofer traces the leak, documents it with photos and gives the manager or board a written scope and price before any repair.', tag: 'repair', offer: 'Roof Leak? *Written Repair Price*' },
      { match: /reserve|budget|plan|phase/, heading: 'Plan the roofs before they plan your budget.', sub: 'Every roof inspected and photographed, then phased proposals and long-range budget planning your board can review together.', tag: 'reserve', offer: 'Roof Reserve Planning, *in Writing*' },
      { match: /apartment|landlord|rental|multi.?family|unit/, heading: 'Apartment roofing, planned around your tenants.', sub: 'A roofer surveys the roof, documents it with photos and gives you a written scope and price, with the work phased around residents, parking and access.', tag: 'apartment', offer: 'Apartment Roofs, *Priced in Writing*' },
      { match: /replac|re.?roof|new.?roof|install/, heading: 'Re-roofing a community, one building at a time.', sub: 'A written scope and price for each building or phase, start dates set ahead for resident notices, and matching roofs from the first building to the last.', tag: 'replacement', offer: 'HOA Re-Roof, *Phased & Priced in Writing*' },
      { match: /hoa|condo|association|board|townhome/, heading: 'A report your board can take into a meeting.', sub: 'Every building, carport and common-area roof inspected and photographed, with a written scope and price your board can review together.', tag: 'hoa', offer: 'HOA Roof Survey & *Written Proposal*' },
    ],
    points: ['Roofer-led survey of every building', 'Written scope and price per building or phase', 'Work phased around residents', license],
    proof: [reviews, 'Licensed, bonded & insured', '12 crews, 4 offices'],
    form: { title: 'Request a roof survey', text: 'Leave your details and a roofer will call you to plan the survey.', button: 'Request My Roof Survey', fine: 'No obligation. A roofer calls you to schedule.', askCompany: true },
    services: [
      { title: 'Every roof inspected', text: 'Each building’s roof, carports and common areas, photographed so decisions don’t rest on memory.' },
      { title: 'Board-ready reports', text: 'Photos, plain-English findings and a written proposal with scope and price for each building or phase.' },
      { title: '*ReserveReady* planning', text: 'Phased proposals and long-range budget planning for boards.' },
      { title: 'Repairs between phases', text: 'Leaks traced to the source and repaired, with photos of the problem and the finished repair.' },
      { title: 'Phased replacements', text: 'Building by building, with start dates, parking changes and access routes set ahead for resident notices.' },
      { title: 'One point of contact', text: 'Schedule, scope and resident questions go to one contact from the first walk to closeout.' },
    ],
    steps: [
      { title: 'Every roof, inspected', text: 'A roofer walks the property and inspects each building’s roof, including carports and common areas, with photos.' },
      { title: 'A report for the board', text: 'Photos, plain-English findings and a written scope and price for each building or phase, before any work.' },
      { title: 'Phased around residents', text: 'Permits pulled, work scheduled building by building and the site kept clean every day, with photos at closeout.' },
    ],
    faqs: { from: '/residential-roofing/hoa-multi-family/', count: 5 },
    reviewsHeading: 'What clients say after the job',
    work: { audience: 'community' },
    workSub: 'Multi-family and community roofs first, then our newest work.',
    closing: { heading: 'Give your board the facts.', text: 'A roofer-led survey, a written scope and price per building or phase, and work planned around residents.' },
  },
});

// County pages: the homeowner page (residential) with the county in the headline, the eyebrow, the line and the closing, the county's own projects
// first in recent work and the county page's FAQs. The ad's keyword still picks the repair, replacement, tile, flat or $199 Roof Check variant.
function countyPage({ name, region, place, cities, image, imageAlt, heading, sub, quote, workSub }) {
  return {
    ...RES,
    path: `/lp/${name}/`,
    name,
    metaTitle: `Free Roof Estimate in ${place}`,
    metaDescription: `Roof repair and replacement in ${place}: a free roofer-led drone evaluation, photos and a written scope and price before any work.`,
    image,
    imageAlt,
    eyebrow: `For ${place} homeowners · ${cities}`,
    offer: `*Free* Roof Estimate in ${place}`,
    heading,
    sub,
    stepper: { needs: homeNeeds, second: 'roof' },
    quote: quote || RES.quote,
    faqs: { from: 'home', questions: ['Is the roof evaluation free', 'Will I know the price', 'Do you offer financing', 'What kind of warranty'] }, // the county pages were removed (December 15 2026)
    work: { region },
    workSub,
    closing: { heading: `Know where your roof stands in ${place}.`, text: 'A roofer looks first, the price is in writing, and the work is backed.' },
  };
}

Object.assign(LANDING_PAGES, {
  'los-angeles': countyPage({
    name: 'los-angeles',
    region: 'la-county',
    place: 'Los Angeles',
    cities: 'the Valley to South LA',
    image: '/images/los-angeles-drone-view.webp',
    imageAlt: 'Aerial view of Los Angeles',
    heading: 'Los Angeles roofers who look before they quote.',
    sub: 'A licensed roofer from our West Hollywood, Woodland Hills or Vernon office inspects your roof with drone footage, shows you photos of what we find and gives you a written scope and price before any work.',
    quote: { name: 'Noam Nahori', text: 'The crew arrived on time every day, kept the property clean, and finished the project exactly as promised.' },
    workSub: 'Roofs we finished across Los Angeles County.',
  }),
  'orange-county': countyPage({
    name: 'orange-county',
    region: 'orange-county',
    place: 'Orange County',
    cities: 'Huntington Beach to Irvine',
    image: '/images/orange-county-drone-view.webp',
    imageAlt: 'Aerial view of an Orange County neighborhood',
    heading: 'Orange County roofing, priced in writing first.',
    sub: 'From the coast to the inland neighborhoods, a licensed roofer inspects your roof with drone footage, shows you photos of what we find and gives you a written scope and price before any work.',
    quote: { name: 'Samuel Mcilwee', text: 'The crew showed up on time, explained everything clearly, and the quality of the work was outstanding.' },
    workSub: 'Recent roofs, our Orange County work first.',
  }),
  riverside: countyPage({
    name: 'riverside',
    region: 'riverside-county',
    place: 'Riverside County',
    cities: 'Riverside & Corona to Temecula',
    image: '/images/riverside-county-drone-view.webp',
    imageAlt: 'Aerial view of downtown Riverside with mountains behind',
    heading: 'Heat wears roofs out where you can’t see it.',
    sub: 'From Riverside and Corona to Menifee, Murrieta and Temecula, a licensed roofer checks how your roof is holding up in the sun, shows you photos and gives you a written scope and price before any work.',
    quote: { name: 'Emilee Crowley', text: 'Definitely within the budget and did a perfect job.' },
    workSub: 'Recent roofs our crews finished across Southern California.',
  }),
  'san-bernardino': countyPage({
    name: 'san-bernardino',
    region: 'san-bernardino-county',
    place: 'San Bernardino County',
    cities: 'Chino & Ontario to Fontana',
    image: '/images/san-bernardino-county-drone-view.webp',
    imageAlt: 'Aerial view of a San Bernardino County neighborhood with a mountain behind',
    heading: 'Sun and Santa Ana winds wear roofs out. Get a roofer’s look.',
    sub: 'From Chino and Ontario to Rancho Cucamonga, Fontana and Colton, a licensed roofer inspects your roof with drone footage, shows you photos of what we find and gives you a written scope and price before any work.',
    quote: { name: 'Jose Linarez', text: 'Their work was fantastic, and we love the outcome. They exceeded my expectations.' },
    workSub: 'Recent roofs, our San Bernardino County work first.',
  }),
});

// The hero, problem first (owner, December 4 2026, after an emergency roofing ad page the owner liked): the H1 asks the visitor's problem as a
// question and answers it with our promise (one word between *stars* in gold with a hand-drawn underline), then one short paragraph in our
// own voice, a big call button and one proof line under it. By page, then by the variant's tag; county pages fall back to the residential
// lines for their variants. Only claims the site already makes: no response or arrival times, no "24/7" (we take emergency calls after hours
// and on weekends), no guarantees, prices only for the $199 Roof Check, and the commercial survey is never called free.
const HEROES = {
  residential: {
    default: ['Worried about your roof? Get a roofer’s *honest* answer, free.', 'A licensed, family-owned roofing company comes out, flies a drone over your roof and shows you photos of what we find. You get a written scope and price before any work, and no pressure.'],
    repair: ['Roof leaking? We’ll find where the water *really* gets in.', 'Leaks rarely start right above the stain. A roofer traces the water back to its source, shows you photos and gives you a written price before the repair.'],
    replacement: ['Need a new roof? Know the full *price* before any work.', 'A roofer looks at your whole roof first. Then you get a written scope and price for the job, built from the deck up by a licensed, bonded and insured contractor.'],
    'tile-relay': ['Tiles fine but the roof leaks? We’ll *renew* what’s underneath.', 'A tile lift & relay keeps your sound tiles and replaces the worn underlayment below them. A roofer checks it first and you get a written price before any work.'],
    tile: ['Cracked or slipped tiles? Talk to a *tile* roofer first.', 'A roofer inspects your tile roof with drone footage, shows you photos of the tiles and the underlayment below, and tells you plainly whether it needs a repair, a lift & relay or a new roof.'],
    flat: ['Flat roof ponding or leaking? We’ll make it *drain* again.', 'A roofer checks the drainage, seams and flashing, shows you photos of what we find and gives you a written scope and price before any work.'],
    shingle: ['Shingles curling or missing? Get a *straight* answer.', 'A roofer inspects your shingles, flashing and vents with drone footage and tells you plainly whether a repair will do, with a written price before any work.'],
    'roof-check': ['Rain on the way? Get your roof *sealed* before it starts.', 'One visit where a roofer seals the vents, pipes and flashings. You pay after the visit, no deposit, and the $199 is credited toward the job if you go ahead with a repair or replacement.'],
    inspection: ['Not sure what shape your roof is in? Find out *free*.', 'A licensed roofer inspects your roof with drone footage, shows you photos of what we find and gives you a written scope and price before any work.'],
  },
  commercial: {
    default: ['Roof trouble at your building? Get a *written* plan, not a guess.', 'A roofer surveys your roof, documents it with photos and gives you a written scope and price. The work is planned around your tenants and operations, so the building stays open.'],
    repair: ['Leak over a tenant’s space? We’ll trace it to the *source*.', 'A roofer finds where the water gets in, documents it with photos and gives your property manager or building engineer a written scope and price before the repair.'],
    replacement: ['Re-roofing an occupied building? Keep your doors *open*.', 'A roofer-led roof survey, a written scope and price, permits pulled, and the work phased by section around your tenants and operations.'],
    flat: ['Flat or TPO roof ponding or splitting? Get it *documented*.', 'A roofer surveys the membrane, seams, drains and flashing, photographs what we find and gives you a written scope and price.'],
    hoa: ['Your board needs a roof plan? Get one it can *approve*.', 'Roof inspections, clear written scopes and photo reports your board and manager can review together before any work.'],
    survey: ['Budgeting for the roof? Start with the *facts*.', 'A roofer-led roof survey with photos and a written scope, so you plan repairs and budgets with what’s actually on your roof.'],
  },
  emergency: {
    default: ['Roof leaking right now? Call a *real* roofer, not a call center.', 'A local, family-owned roofing company takes emergency calls after hours and on weekends. We protect the roof, tarp it when needed to stop more water getting in, and make the repair when it’s safe.'],
    tarp: ['Roof open to the weather? We’ll *cover* it first.', 'When the permanent repair has to wait, we tarp the damaged area to limit more water damage. Then a roofer gives you a written scope and price for the real fix.'],
    storm: ['Storm or wind damage? Call *now*, even after hours.', 'A roofer inspects the damage and the roof around it, photographs everything, tarps it when needed and gives you a written price for the permanent repair.'],
    leak: ['Water coming through the ceiling? Call us *now*.', 'Move belongings away from the leak and stay off the roof. A roofer traces where the water is getting in, tarps it when needed and gives you a written price for the repair.'],
    insurance: ['Filing a roof claim? Start with *clear* photos.', 'A roofer documents the damage with photos and a written scope and price you can share with your insurance company, and tarps the roof when it’s needed.'],
  },
  'el-nino': {
    default: ['El Niño is here. Is your roof *ready*?', 'Every big El Niño storm tests every weak spot on your roof at once. Book a free roofer-led drone evaluation now and see photos of what we find.'],
    repair: ['Weak spots on your roof? Fix them *before* the next storm.', 'El Niño is here, and every big storm tests every weak spot at once. A roofer finds where water could get in, shows you photos and gives you a written price for any repair.'],
    replacement: ['El Niño is here. Will your old roof make it? *Know* before it rains.', 'A roofer looks at your whole roof with drone footage and tells you plainly whether it needs repair, maintenance or replacement, with a written price.'],
  },
  'tile-roofing': {
    'tile-relay': ['Tiles fine but the roof leaks? We’ll *renew* what’s underneath.', 'A tile lift & relay keeps your sound tiles and replaces the worn underlayment below them. A roofer checks it first and you get a written price before any work.'],
    default: ['Tile roof leaking? It’s usually what’s *under* the tiles.', 'Clay and concrete tiles often outlast the underlayment below them. A roofer inspects your roof with drone footage, shows you photos and tells you plainly whether it needs a repair, a lift & relay or a new tile roof.'],
    repair: ['Broken or slipped tiles? We’ll *match* them and stop the leak.', 'A roofer traces the leak, replaces broken tiles with the closest match and checks the underlayment below, with photos and a written price before any repair.'],
    replacement: ['Time for a new tile roof? See the full *price* first.', 'A roofer looks at your roof first. Then you get a written scope and price for the whole tile roof, built from the deck up by a licensed, bonded and insured contractor.'],
    inspection: ['What’s under your tiles? Find out *free*.', 'A licensed roofer inspects your tile roof with drone footage, shows you photos of what we find and gives you a written scope and price before any work.'],
  },
  'flat-roofing': {
    default: ['Flat roof ponding or leaking? We’ll make it *drain* again.', 'A roofer checks the drainage, seams and flashing with drone footage, shows you photos of what we find and gives you a written scope and price for a repair or a new flat roof.'],
    repair: ['Flat roof leaking? We’ll find the *opening*, not just the stain.', 'Water travels under a flat roof before it shows inside. A roofer traces it to the opening, shows you photos and gives you a written price before any repair.'],
    torch: ['Need a torch-down roof? It’s all in the *seams*.', 'A base sheet and a cap sheet fused into one surface, after a full tear-off. A roofer looks first and you get a written price before any work.'],
    cool: ['Top floor too hot? A white roof *reflects* the sun.', 'A roofer checks your flat roof first, then you get a written scope and price for a new roof with a reflective white cap sheet.'],
    replacement: ['Old flat roof worn out? Get a new one sloped to *drain*.', 'Torn off to the deck, damaged deck replaced, and a new roof built so water leaves it. A written scope and price before any work.'],
  },
  'hoa-apartment-roofing': {
    default: ['Roofs aging across your community? Get a plan your board can *approve*.', 'A roofer inspects every building, carport and common-area roof, photographs it and gives you a written scope and price for each building or phase before any work.'],
    repair: ['Leak over a unit? We’ll fix it at the *source*.', 'A roofer traces the leak, documents it with photos and gives the manager or board a written scope and price before any repair.'],
    reserve: ['Roof reserves coming up? Plan with *facts*, not guesses.', 'Every roof inspected and photographed, then phased proposals and long-range budget planning your board can review together.'],
    apartment: ['Re-roofing with tenants home? We’ll work *around* them.', 'A roofer surveys the roof, documents it with photos and gives you a written scope and price, with the work phased around residents, parking and access.'],
    replacement: ['Re-roofing the whole community? One building at a *time*.', 'A written scope and price for each building or phase, start dates set ahead for resident notices, and matching roofs from the first building to the last.'],
    hoa: ['Board meeting coming up? Bring a roof report it can *trust*.', 'Every building, carport and common-area roof inspected and photographed, with a written scope and price your board can review together.'],
  },
};
// County pages: their own question; the paragraph is the county page's `sub`
const COUNTY_HEROES = {
  'los-angeles': 'Need a roofer in Los Angeles? Get one who *looks* before quoting.',
  'orange-county': 'Need a roofer in Orange County? Get the price in *writing* first.',
  riverside: 'Inland heat wearing out your roof? See where, *free*.',
  'san-bernardino': 'Sun and Santa Ana winds hard on your roof? Get a roofer’s *look*.',
};
const heroFor = (page, tag) => {
  const own = HEROES[page.name]?.[tag];
  if (own) return own;
  if (COUNTY_HEROES[page.name]) return tag === 'default' || !HEROES.residential[tag] ? [COUNTY_HEROES[page.name], page.sub] : HEROES.residential[tag];
  return HEROES[page.name]?.default || HEROES.residential.default;
};

// The variant for the ad that sent the visitor (or the page's default): { dream (the H1), text (the paragraph), offer, heading, sub, service, tag }
export function pickVariant(page, params = {}) {
  const hero = (tag) => ({ dream: heroFor(page, tag)[0], text: heroFor(page, tag)[1] });
  const base = { ...hero('default'), offer: page.offer, heading: page.heading, sub: page.sub, service: page.service, tag: 'default', form: {} };
  for (const key of ['utm_term', 'utm_content', 'utm_campaign']) {
    const value = String(Array.isArray(params[key]) ? params[key][0] : params[key] || '').toLowerCase().replace(/[+_]/g, ' ');
    if (!value) continue;
    const hit = page.variants.find((v) => v.match.test(value));
    if (hit) return { ...base, ...hit, ...hero(hit.tag), service: hit.service || page.service, form: hit.form || {} };
  }
  return base;
}
