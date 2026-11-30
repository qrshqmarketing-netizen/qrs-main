// Shared between the /start/ request steps (data/start.js), the Instant Quote
// (components/widgets/InstantQuote.jsx), the lead endpoint (app/api/lead/route.js) and the MCP request_estimate
// tool (lib/mcpTools.js), so they all offer, and accept, the exact same choices.

export const SERVICE_OPTIONS = [
  'Roof inspection / roof check',
  'Roof maintenance plan',
  'Roof repair',
  'Roof replacement',
  'Tile lift & relay',
  'Flat roofing',
  'Shingle roofing',
  'Commercial or HOA roofing',
  'Not sure yet',
];

// "How urgent is it?" on the estimate form (owner, November 30 2026). It goes first in the message ("Urgency: …"), so the email, the sheet and
// Supabase all carry it with no new column; "Water is coming in now" puts URGENT in the lead email's subject (lib/leads.js).
export const URGENCY_OPTIONS = ['Water is coming in now', 'It leaks when it rains', 'Storm or wind damage', 'No leak, planning ahead'];

export const ROOF_TYPES = ['Not sure', 'Tile', 'Shingle', 'Flat']; // 'Metal' hidden for now (owner, November 2 2026)

// "Preferred time" for the visit (optional, on /start/): windows inside our weekday hours (BUSINESS.hours in data/site.js, Monday-Friday 8 am-6 pm).
// Shown in the lead email and its own spreadsheet column, next to the preferred date.
export const VISIT_TIMES = ['Morning (8 am–12 pm)', 'Afternoon (12–3 pm)', 'Late afternoon (3–6 pm)', 'Flexible'];

// "How did you find us?" (optional). Shown in the lead email and its own spreadsheet column.
export const FOUND_US_OPTIONS = [
  'Google search',
  'Google Maps',
  'AI chat (ChatGPT, Gemini, Copilot, etc.)',
  'Yelp',
  'Facebook or Instagram',
  'Nextdoor',
  'Friend, family or neighbor',
  'Returning customer',
  'Other',
];

// The optional "Help us come prepared" step on the thank-you page after a request (owner, November 30 2026; components/sections/LeadDetails.jsx,
// app/api/lead/details/route.js). Each answer is checked against these lists on the server.
export const PROPERTY_TYPES = ['Single-family home', 'Condo or townhome', 'Apartment building', 'Commercial building', 'Other'];
export const ROOF_AGES = ['Under 10 years', '10 to 20 years', 'Over 20 years', 'Not sure'];
export const NOTICED_OPTIONS = ['Ceiling or wall stain', 'Water dripping inside', 'Missing or damaged shingles or tiles', 'Water standing on a flat roof', 'Storm or wind damage', 'Nothing yet, just planning'];
export const CALL_TIMES = ['Morning', 'Midday', 'Afternoon', 'Any time'];
