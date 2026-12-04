// Google Business Profile visitors. A link with utm_campaign=gbp-<profile>, like
//   /service-areas/la-county/vernon/?utm_source=google&utm_medium=organic&utm_campaign=gbp-vernon
// shows a small welcome card on that visit (components/widgets/CampaignWelcome.jsx), and the campaign is attached to any
// lead the visitor sends (lib/attribution.js). Only the campaign names listed here get a card, and the card shows the
// words below, never text taken from the link. To add a profile, add a line with its utm_campaign name.
//
// SHOW_WELCOME_CARD switches the card on or off. Off, the visit's utm tags are still saved and attached to leads.
export const SHOW_WELCOME_CARD = false;
//
// place: the profile's name in the heading; office: which office the card shows (citySlug in OFFICES, data/site.js);
// line: one sentence about the work from that office; cta: label of the gold button (it goes to the page's estimate form).
import { OFFICES } from '@/data/site';

const officeIn = (citySlug) => OFFICES.find((o) => o.citySlug === citySlug);

export const GBP_PROFILES = {
  'gbp-west-hollywood': {
    place: 'West Hollywood',
    office: officeIn('west-hollywood'),
    line: 'Roofing for West Hollywood homes, from our West Hollywood office.',
    cta: 'Free Estimate',
  },
  'gbp-woodland-hills': {
    place: 'Woodland Hills',
    office: officeIn('woodland-hills'),
    line: 'Roofing for Woodland Hills homes, from our Valley office on Ventura Boulevard.',
    cta: 'Free Estimate',
  },
  'gbp-vernon': {
    place: 'Vernon',
    office: officeIn('vernon'),
    line: 'Roof repair, replacement and maintenance for Vernon’s warehouses and plants, from our local office.',
    cta: 'Request a Roof Survey',
  },
  'gbp-san-jose': {
    place: 'San Jose',
    office: officeIn('san-jose'),
    line: 'Roofing for San Jose and Santa Clara County homes, from our North San Jose office.',
    cta: 'Free Estimate',
  },
};
