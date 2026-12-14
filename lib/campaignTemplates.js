// The recommended email campaigns (owner, December 14 2026: "set up email campaigns that are worth running and increase sales"). One series per
// step of the lead pipeline, so every lead gets the email that moves it to the next step, and the series stops by itself when the team moves the
// lead on (lib/drips.js). Added from /admin/campaigns/ ("Add the recommended campaigns"), always paused, so the team reads them, sends a test
// and turns each on. Plain data, safe for the dashboard's browser code.
//
// Rules for the words (the site's rules, AGENTS.md): only claims the site already makes; homes get the free roofer-led roof evaluation, commercial
// and HOA leads the roofer-led roof survey, never called free; no prices, discounts, deadlines or response times; the warranty always "(call for
// details)"; financing is Momnt Financing or Service Financing, subject to credit approval. Every email asks for one thing (reply, call or one
// link); a paragraph that is only a link is drawn as a button. {first_name}, {phone}, {reviews} (the Google review count) and {license} are filled
// in when it is sent.
//
// segment: 'home' (homeowners), 'commercial' (commercial, HOA and property management leads: lib/drips.js isCommercialLead) or 'all'.
// max_age_days: only leads that came in during the last N days are added, so switching a campaign on doesn't email years-old leads.

const SIGN = 'The QRS team';

export const CAMPAIGN_TEMPLATES = [
  {
    key: 'new-home',
    name: 'New leads: book the free roof evaluation',
    why: 'Homeowners still in New a day after asking. Explains the free evaluation and asks for a time. Stops as soon as you move the lead on.',
    audience_status: 'new',
    segment: 'home',
    max_age_days: 21,
    steps: [
      {
        delay_days: 1,
        subject: 'Your free roof evaluation: how it works',
        body: `Hi {first_name},\n\nThanks for asking us about your roof. In case we haven’t connected yet, here’s how it works.\n\n**1. A roofer looks first.** Not a salesperson: one of our roofers looks at your roof, with drone footage and photos of what we find.\n\n**2. One clear next step.** Repair, monitor, maintain or replace, explained in plain English.\n\n**3. A written price before any work.** You decide with everything in front of you, and there’s no obligation.\n\nThe evaluation is free for homes. Just reply to this email with a day and time that works for you, or call us at {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 3,
        subject: '{reviews} Google reviews, and what they say',
        body: `Hi {first_name},\n\nChoosing a roofer is a big decision, so here’s what you can check before you let anyone on your roof.\n\n**{reviews} Google reviews** from homeowners and businesses we’ve worked for.\n\n**Licensed since 2020**, CSLB #{license}, licensed, bonded and insured, with a BBB A+ rating.\n\n**A 10-year workmanship warranty** on the roofs we install (call for details).\n\n[Read our reviews](/reviews/)\n\nWhen you’re ready, reply with a good time for your free roof evaluation, or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 4,
        subject: 'Still want a roofer to look at your roof?',
        body: `Hi {first_name},\n\nWe haven’t been able to set up your free roof evaluation yet. If you still want a roofer to take a look, reply with a day and time, or call {phone}.\n\nIf now isn’t a good time, reply “later” and we’ll check back.\n\nAnd if water is ever coming in, call us right away. We take emergency calls after hours and on weekends.\n\n${SIGN}`,
      },
    ],
  },
  {
    key: 'contacted-home',
    name: 'Contacted: get the evaluation on the calendar',
    why: 'Homeowners you’ve talked to who haven’t booked yet. Asks for a time, shows how to compare roofers, then a polite last check-in.',
    audience_status: 'contacted',
    segment: 'home',
    max_age_days: 45,
    steps: [
      {
        delay_days: 2,
        subject: 'A good time for your roof evaluation?',
        body: `Hi {first_name},\n\nFollowing up on our conversation about your roof. The next step is a free roof evaluation: a roofer looks at your roof, shows you photos of what we find and gives you one clear next step, with a written price before any work.\n\nWhat day and time work for you? Just reply to this email, or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 5,
        subject: 'What to check before you hire a roofer',
        body: `Hi {first_name},\n\nWhoever you choose for your roof, these are worth checking first:\n\n**A license you can look up.** Ours is CSLB #{license}, licensed since 2020.\n\n**A written price before any work**, with every item on it explained.\n\n**Permits pulled** where the job needs one.\n\n**Cleanup every day**, with magnetic sweeps for nails.\n\n**A warranty in writing.** We back the roofs we install with a 10-year workmanship warranty (call for details).\n\n[See our credentials](/credentials/)\n\nReady to book your free evaluation? Reply with a good time, or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 7,
        subject: 'Should we close your file?',
        body: `Hi {first_name},\n\nWe haven’t heard back about your roof evaluation, so we don’t want to keep emailing if the timing isn’t right.\n\nReply with one word and we’ll take it from there:\n\n**“Yes”** if you’d still like a roofer to look at your roof.\n\n**“Later”** if you’d like us to check back in a few months.\n\nOr call {phone} any time.\n\n${SIGN}`,
      },
    ],
  },
  {
    key: 'scheduled-home',
    name: 'Scheduled: get ready for the visit',
    why: 'Sent once when a homeowner’s visit is on the calendar: what we look at and what to have ready, so the visit is useful and isn’t missed.',
    audience_status: 'scheduled',
    segment: 'home',
    max_age_days: 30,
    steps: [
      {
        delay_days: 0,
        subject: 'Your roof evaluation: what to expect',
        body: `Hi {first_name},\n\nThanks for booking your roof evaluation. Here’s how to get the most out of it.\n\n**What we look at.** The roof itself, flashings around chimneys, vents and skylights, valleys, edges and gutters, with drone footage and photos of what we find.\n\n**Good to have ready.** Where you’ve seen leaks or stains (photos help), anything you know about your roof’s age or past repairs, and your questions.\n\n**If you can,** let us know how to reach the attic, and keep pets inside while we’re on the roof.\n\nAfterward you get one clear next step and, for any work, a written price before anything starts.\n\nNeed to change the time? Just reply to this email or call {phone}.\n\n${SIGN}`,
      },
    ],
  },
  {
    key: 'estimate-home',
    name: 'Estimate sent: follow up on the written price',
    why: 'Homeowners with your written price in hand. Offers to go through it, shows the financing, explains how to compare quotes, then asks if the project is still on.',
    audience_status: 'estimate',
    segment: 'home',
    max_age_days: 90,
    steps: [
      {
        delay_days: 2,
        subject: 'Any questions about your written estimate?',
        body: `Hi {first_name},\n\nYou have our written estimate for your roof. If anything on it isn’t clear, we’re happy to go through it with you line by line, by phone or in person.\n\nJust reply to this email with your questions, or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 4,
        subject: 'Ways to pay for a new roof',
        body: `Hi {first_name},\n\nA new roof is a big expense, and it rarely comes at a convenient time. For roof replacements, homeowners can apply for financing through Momnt Financing or Service Financing, subject to credit approval, and pay over time.\n\n[See the financing options](/roof-financing/)\n\nQuestions about it, or about your estimate? Reply or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 6,
        subject: 'Comparing roof quotes? Check these lines',
        body: `Hi {first_name},\n\nIf you’re comparing quotes, the lowest number isn’t always the cheapest roof. Look for these on every quote:\n\n**Tear-off to the deck**, and what happens if damaged wood is found.\n\n**New underlayment, flashings and drip edge**, not reused ones.\n\n**The permit**, pulled by the roofer.\n\n**Cleanup**, including a magnetic nail sweep.\n\n**The warranty**, in writing.\n\nOur guide goes through it line by line:\n\n[Why the cheapest quote can cost more](/blog/cheapest-roofing-quote/)\n\nWant us to walk through our estimate next to another one? Reply or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 9,
        subject: 'Is your roof project still on?',
        body: `Hi {first_name},\n\nWe wanted to check in on your roof before the next big rain. A small issue that’s fixed now is almost always simpler than a leak in the middle of a storm.\n\nReply with one word and we’ll take it from there:\n\n**“Ready”** to get on the schedule.\n\n**“Questions”** if you’d like to talk it through first.\n\n**“Later”** if you’d like us to check back.\n\nOr call {phone}.\n\n${SIGN}`,
      },
    ],
  },
  {
    key: 'contacted-commercial',
    name: 'Commercial: book the roof survey',
    why: 'Commercial, HOA and property management leads you’ve talked to who haven’t booked the roof survey. Never calls the survey free.',
    audience_status: 'contacted',
    segment: 'commercial',
    max_age_days: 60,
    steps: [
      {
        delay_days: 2,
        subject: 'Scheduling your roof survey',
        body: `Hi {first_name},\n\nFollowing up on our conversation about your building. The next step is a roofer-led roof survey: we photograph every finding, then give you a written scope and price before any work, ready for an owner or a board to review.\n\nReply with a day that works and who we should meet on site (a property manager or building engineer), or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 5,
        subject: 'How we keep your building open during roof work',
        body: `Hi {first_name},\n\nThe question we hear most from owners and managers: can the building stay open? Here’s how we plan for it.\n\n**One section at a time**, with temporary cover when it’s needed.\n\n**Access, staging, deliveries and quiet hours** settled with you in advance.\n\n**Self-adhered systems** where a torch is the wrong tool near tenants.\n\n**Daily cleanup**, with magnetic sweeps for nails.\n\n[How phased roof work runs](/blog/stay-open-during-a-roof-replacement/)\n\nReady to book the survey? Reply or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 9,
        subject: 'Should we follow up later?',
        body: `Hi {first_name},\n\nWe haven’t been able to set up your roof survey yet, so we don’t want to keep emailing if the timing isn’t right.\n\nReply **“Now”** to schedule it, or **“Later”** and we’ll check back when it suits you. Or call {phone}.\n\n${SIGN}`,
      },
    ],
  },
  {
    key: 'estimate-commercial',
    name: 'Commercial: follow up on the scope and price',
    why: 'Commercial and HOA leads with your written scope and price. Offers to walk owners or a board through it, explains the options, then checks in.',
    audience_status: 'estimate',
    segment: 'commercial',
    max_age_days: 120,
    steps: [
      {
        delay_days: 3,
        subject: 'Questions about your roof scope?',
        body: `Hi {first_name},\n\nYou have our written scope and price for your roof. If it would help, we’re happy to walk you, the owner or your board through it, with the photos from the survey.\n\nReply to set a time, or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 7,
        subject: 'Repair, phase or replace: your options',
        body: `Hi {first_name},\n\nNot every roof needs to be replaced at once. Depending on what the survey found, the options usually range from targeted repairs to replacing the roof one section at a time, so the work fits a budget and the building stays open.\n\n[How to decide: repair, restore or replace](/blog/commercial-roof-repair-restore-or-replace/)\n\nWant us to show a phased option for your building? Reply or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 10,
        subject: 'Is your roof project still moving?',
        body: `Hi {first_name},\n\nChecking in on your roof project. Reply **“Ready”** to get it on the schedule, **“Questions”** to talk it through, or **“Later”** and we’ll check back. Or call {phone}.\n\n${SIGN}`,
      },
    ],
  },
  {
    key: 'won-home',
    name: 'Won: thank you, review and referral',
    why: 'Homeowners whose job is done. Asks for a review, then a referral, then offers roof maintenance. Reviews and referrals bring the cheapest new jobs.',
    audience_status: 'won',
    segment: 'home',
    max_age_days: 120,
    steps: [
      {
        delay_days: 3,
        subject: 'Thank you for choosing QRS',
        body: `Hi {first_name},\n\nThank you for trusting us with your roof. If anything isn’t right, reply to this email and we’ll take care of it.\n\nIf you were happy with the work, a short review would mean a lot to our family-owned team. It helps your neighbors find a roofer they can trust.\n\n[Leave us a review](/reviews/#leave-a-review)\n\n${SIGN}`,
      },
      {
        delay_days: 14,
        subject: 'Know someone who needs a roofer?',
        body: `Hi {first_name},\n\nMost of our best jobs come from people like you telling a friend, a family member or a neighbor. If someone you know has a leak, an old roof or a question, forward them this email or give them our number: {phone}.\n\nThey’ll get the same free roof evaluation and written price before any work that you did.\n\nThank you,\n\n${SIGN}`,
      },
      {
        delay_days: 60,
        subject: 'Keep your roof in shape',
        body: `Hi {first_name},\n\nA roof lasts longest when small things are caught early. Two easy ways to keep yours in shape:\n\n**The RoofCare Plan:** two visits a year timed to the rains, a photo report after each one, month to month, and you pay after each visit.\n\n**A one-time RoofRevive tune-up**, if you’d rather book a single visit.\n\n[See the maintenance plans](/roof-maintenance-plans/)\n\nQuestions? Reply or call {phone}.\n\n${SIGN}`,
      },
    ],
  },
  {
    key: 'won-commercial',
    name: 'Won (commercial): review and maintenance',
    why: 'Commercial and HOA clients whose job is done. Asks for a review (the site has none from a commercial client yet), then offers scheduled maintenance.',
    audience_status: 'won',
    segment: 'commercial',
    max_age_days: 120,
    steps: [
      {
        delay_days: 5,
        subject: 'Thank you for working with QRS',
        body: `Hi {first_name},\n\nThank you for trusting us with your building’s roof. If anything isn’t right, reply to this email and we’ll take care of it.\n\nIf you were happy with the work, a short review would help other owners and managers find a roofer they can trust.\n\n[Leave us a review](/reviews/#leave-a-review)\n\n${SIGN}`,
      },
      {
        delay_days: 30,
        subject: 'Keeping your roof on schedule',
        body: `Hi {first_name},\n\nScheduled visits catch drains, seams and flashings before they become leaks over a tenant. We document each visit with photos, so owners and boards see what was found and what was done.\n\n[See commercial roof maintenance](/commercial-roofing/maintenance/)\n\nWant a maintenance schedule for your building? Reply or call {phone}.\n\n${SIGN}`,
      },
    ],
  },
  {
    key: 'lost-home',
    name: 'Lost: check back later',
    why: 'Homeowners marked Lost. Two friendly check-ins months apart: a second opinion and financing, then a look before the rainy season.',
    audience_status: 'lost',
    segment: 'home',
    max_age_days: 365,
    steps: [
      {
        delay_days: 30,
        subject: 'If anything changes with your roof',
        body: `Hi {first_name},\n\nIt’s been a little while since we talked about your roof. If anything has changed, a new stain, a leak or just a question, we’re still here.\n\nA second opinion is free for homes, with a written price before any work, and roof replacements can be financed through Momnt Financing or Service Financing, subject to credit approval.\n\nReply to this email or call {phone}.\n\n${SIGN}`,
      },
      {
        delay_days: 90,
        subject: 'A 60-second roof check before the rain',
        body: `Hi {first_name},\n\nYou can learn a lot about your roof without climbing on it. Our guide shows what to look for from the ground in about a minute.\n\n[Check your roof from the ground](/blog/how-to-check-your-roof-from-the-ground/)\n\nIf you see something you don’t like, reply or call {phone} and a roofer will take a look.\n\n${SIGN}`,
      },
    ],
  },
];

export const templateByKey = (key) => CAMPAIGN_TEMPLATES.find((t) => t.key === key) || null;
