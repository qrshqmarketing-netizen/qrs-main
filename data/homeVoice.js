// The home page's English copy in the voice of a long-standing local trade business (owner, December 15 2026: "use the writing style of"
// redlillyplumbing.com, adapted to QRS): Title Case headings, "X You Can Count On" value lines, a slogan in the hero, neighborly local pride
// without naming any city (no place names on any page), confident but no guarantees, exclamation marks only on calls to action.
// Every fact is one the site already states. Keys are the earlier English lines (they are also the keys of the Spanish copy in
// data/i18n/esSimpleHome.js, so /es/ is unchanged); SimpleHome.jsx shows the value on the English home page.
import { GOOGLE_REVIEWS } from '@/data/site';

export const HOME_VOICE = {
  // Who we are
  'Who we are': 'Who We Are',
  'A roofer looks at your roof first': 'A Real Roofer Looks at Your Roof First',
  'Quality Roofing Specialists is a family-owned roofing contractor for homes, HOAs and commercial buildings. Every job starts the same way: a roofer looks at the roof, you get photos of what we find, and you get a written scope and price before any work begins.':
    'Quality Roofing Specialists is a family-owned roofing contractor, and our roofers are your neighbors. Every job starts the same way: a roofer gets up on your roof, takes photos of what we find and explains it in plain English. Then you get a written scope and price before any work begins, for your home, your HOA or your business.',
  'Written price first.': 'Pricing You Can Trust.',
  'No surprises once the work starts.': 'A written price before any work starts, with no surprises once it does.',
  'Local crews.': 'Crews You Can Count On.',
  'Each one works on one kind of roof: shingle, tile or flat.': 'Each of our 12 crews works on one kind of roof: shingle, tile or flat.',
  'Work that’s backed.': 'Work That’s Backed.',
  'More about QRS': 'Get to Know QRS',
  // The two photos (no place names on any page)
  'A home re-roofed in gray architectural shingles by QRS in Placentia': 'A home re-roofed in gray architectural shingles by QRS',
  'A commercial building with a new white flat roof replaced by QRS in Los Angeles': 'A commercial building with a new white flat roof replaced by QRS',
  // Reviews
  Reviews: 'Reviews',
  'What our customers say': 'Our Customers Say It Best',
  '{count} Google reviews from homeowners and businesses we have roofed.': `{count} Google reviews from the homeowners and businesses we’ve roofed. Here are a few of them.`,
  'More reviews': 'Read All Reviews',
  // Trust
  'Why homeowners and businesses choose us': 'Why Your Neighbors Choose Quality Roofing Specialists',
  'Roofer-led evaluation': 'Communication You Can Count On',
  'A roofer looks at your roof, takes photos and tells you in plain English what it needs.':
    'A roofer walks your roof, takes photos and tells you in plain English what it needs, in English, Spanish or Tagalog.',
  'Licensed, bonded & insured': 'Credentials You Can Check',
  'Clean, permitted work': 'A Job Site You Can Live With',
  // Projects band
  'See the roofs we have finished': 'See Our Work for Yourself',
  'Real QRS jobs, each with its own photos and the story of the work.': 'Real QRS jobs, each with its own photos and the story behind the work.',
  'View Projects': 'View Our Projects',
  // Services
  Services: 'Services',
  'Our services': 'Roofing Services for Every Home and Business',
};

// A bold headline over each review, in the reviewer's own words (quoted exactly; only the first letter capitalized)
export const REVIEW_HEADLINES = {
  'Samuel Mcilwee': 'Exceeded my expectations from start to finish.',
  'Liron Yosef': 'I have a beautiful roof now.',
  'Stella Ink LA': 'The final result looks amazing.',
};

export const HOME_HERO = {
  where: 'Family-Owned · Proudly Licensed Since {year}',
  text: `Built From the Deck Up. Backed by Our Word. Top-rated, expert roof repair, replacement and inspections for homes and businesses, from a manufacturer-certified roofing contractor with ${GOOGLE_REVIEWS.count} Google reviews.`,
  actions: [
    { label: 'Schedule Your Free Estimate Today!', href: '/start/', style: 'gold' },
    { label: 'View Our Projects', href: '/projects/', style: 'line' },
  ],
};

export const HOME_CLOSING = {
  heading: 'We’re Here When You __Need__ Us',
  text: 'A leak, storm damage or a roof that’s simply worn out? Don’t wait for the next rain. Call us or schedule your free roof evaluation today!',
  cta: { label: 'Free Estimate', href: '#roof-check' },
};
