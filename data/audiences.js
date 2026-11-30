// "Find the right roofing for your property" on the home page (owner, November 30 2026, after legitscript.com's solutions tabs): one tab per
// audience, each with its own service pages, who it is for, the right ask and one piece of proof. Only pages that exist and claims the site
// already makes: homeowners get the free roof evaluation ("Free Estimate"); HOA, property manager and commercial tabs ask for the roofer-led roof
// survey, never called free. Proof is a real Google review (homeowners) or a real project page; there is no HOA or commercial review yet, so
// those tabs show a project instead. components/home/AudienceTabs.jsx renders it.
// `more`: a compact "More services" row of links in each panel (owner, November 30 2026): with it the home page's two link sections ("Commercial &
// industrial" and "Repair & replacement", StudioLinks) were folded in here, so every page they linked still has a link from the home page.
import { LA_90020_PROJECT } from './pages/la-90020-project';
import { LA_90029_PROJECT } from './pages/la-90029-project';
import { WESTMINSTER_COMMERCIAL_PROJECT } from './pages/westminster-commercial-project';

const project = (p, kicker) => ({ type: 'project', kicker, href: p.path, title: p.label, image: p.image, imageAlt: p.imageAlt });

export const AUDIENCES = [
  {
    id: 'homeowners',
    label: 'Homeowners',
    heading: 'Roofing for your home',
    text: 'Roof repair and roof replacement in Los Angeles and Orange County for shingle, tile and flat roofs, from one leak to a full tear-off. A roofer looks at your roof first, and the evaluation is free.',
    links: [
      { label: 'Roof Repair', href: '/roof-repair/', text: 'Leaks traced to where the water gets in and fixed there, not covered over.' },
      { label: 'Roof Replacement', href: '/roof-replacement/', text: 'A full tear-off and a new roof from the deck up, usually in 3 to 5 days.' },
      { label: 'Roof Inspection', href: '/roof-inspection/', text: 'A free, roofer-led evaluation with drone footage, photos and one clear next step.' },
      { label: 'Roof Maintenance Plans', href: '/roof-maintenance-plans/', text: 'Seasonal visits that catch small problems before the rain does.' },
    ],
    serve: 'Single-family homes with shingle, tile or flat roofs, across Los Angeles and Orange County.',
    more: [
      { label: 'Shingle roof repair', href: '/residential-roofing/shingle-roofing/repair/' },
      { label: 'Tile roof repair', href: '/residential-roofing/tile-roofing/repair/' },
      { label: 'Flat roof repair', href: '/residential-roofing/flat-roofing/repair/' },
      { label: 'Emergency roof repair', href: '/roof-repair/emergency/' },
      { label: 'Shingle roof replacement', href: '/residential-roofing/shingle-roofing/replacement/' },
      { label: 'Tile roof replacement', href: '/residential-roofing/tile-roofing/replacement/' },
      { label: 'Tile lift & relay', href: '/residential-roofing/tile-roofing/lift-and-relay/' },
      { label: 'Flat roof replacement', href: '/residential-roofing/flat-roofing/replacement/' },
      { label: 'Torch down roofing', href: '/residential-roofing/flat-roofing/torch-down/' },
      { label: 'Cool roofing', href: '/residential-roofing/cool-roofing/' },
      { label: 'Free online roof estimate', href: '/free-roof-estimate/' },
    ],
    cta: { label: 'Free Estimate', href: '#roof-check' },
    proof: {
      type: 'review',
      quote: 'The crew showed up on time, explained everything clearly, and the quality of the work was outstanding.',
      name: 'Samuel Mcilwee',
      source: 'Google review',
    },
  },
  {
    id: 'hoa',
    label: 'HOAs & multi-family',
    heading: 'Roofing for HOAs and multi-family buildings',
    text: 'Condo and townhome communities and apartment buildings, with one point of contact and photo reports your board or manager can review.',
    links: [
      { label: 'HOA & Multi-Family Roofing', href: '/residential-roofing/hoa-multi-family/', text: 'Building-by-building plans, written proposals and photo reports for board meetings.' },
      { label: 'Flat Roof Replacement', href: '/residential-roofing/flat-roofing/replacement/', text: 'New low-slope roofs built to drain, on buildings of any size.' },
      { label: 'Shingle Roof Replacement', href: '/residential-roofing/shingle-roofing/replacement/', text: 'A full tear-off and new underlayment, flashings and shingles.' },
      { label: 'Roof Maintenance Plans', href: '/roof-maintenance-plans/', text: 'Scheduled visits with a photo report after each one.' },
    ],
    serve: 'Condo and townhome associations, apartment buildings, their boards and managers.',
    more: [
      { label: 'Flat roof repair', href: '/residential-roofing/flat-roofing/repair/' },
      { label: 'Tile lift & relay', href: '/residential-roofing/tile-roofing/lift-and-relay/' },
      { label: 'Cool roofing', href: '/residential-roofing/cool-roofing/' },
      { label: 'Property management roofing', href: '/commercial-roofing/property-managers/' },
    ],
    cta: { label: 'Request a Roof Survey', href: '#roof-check' },
    proof: project(LA_90020_PROJECT, 'Recent project'),
  },
  {
    id: 'property-managers',
    label: 'Property managers',
    heading: 'Roofing for property managers',
    text: 'Roofer-led surveys with photos, written scopes your owners can approve, and work planned around your tenants.',
    links: [
      { label: 'Property Management Roofing', href: '/commercial-roofing/property-managers/', text: 'One roofing contact for every building in your portfolio.' },
      { label: 'Property Manager Roof Packet', href: '/commercial-roofing/property-managers/#property-manager-packet', text: 'A free two-page packet: portfolio roof assessment, budget outlook and tenant leak steps.' },
      { label: 'Commercial Roof Maintenance', href: '/commercial-roofing/maintenance/', text: 'Each roof on its own schedule, with its own photo report.' },
      { label: 'Commercial Roof Repair', href: '/commercial-roofing/repair/', text: 'Leaks found and fixed, with before-and-after photos for owners and tenants.' },
    ],
    serve: 'Property managers and owners of apartment, retail, office and industrial buildings.',
    more: [
      { label: 'Commercial roof replacement', href: '/commercial-roofing/replacement/' },
      { label: 'HOA & multi-family roofing', href: '/residential-roofing/hoa-multi-family/' },
      { label: 'Office building roofing', href: '/commercial-roofing/office-buildings/' },
      { label: 'Retail roofing', href: '/commercial-roofing/retail/' },
      { label: 'Warehouse roofing', href: '/commercial-roofing/warehouses/' },
    ],
    cta: { label: 'Request a Roof Survey', href: '#roof-check' },
    proof: project(WESTMINSTER_COMMERCIAL_PROJECT, 'Recent project'),
  },
  {
    id: 'commercial',
    label: 'Commercial & industrial',
    heading: 'Roofing for commercial and industrial buildings',
    text: 'As commercial roofing contractors in Los Angeles and Orange County, we repair, maintain and replace low-slope roofs in phases, so your building stays open while the work is done.',
    links: [
      { label: 'Commercial Roof Repair', href: '/commercial-roofing/repair/', text: 'The detail that failed, repaired properly, from flashings to drains.' },
      { label: 'Commercial Roof Replacement', href: '/commercial-roofing/replacement/', text: 'Phased by section so only one part of the roof is open at a time.' },
      { label: 'TPO Roofing', href: '/commercial-roofing/tpo-roofing/', text: 'White single-ply roofs with seams welded by hot air.' },
      { label: 'Industrial Roofing', href: '/commercial-roofing/industrial/', text: 'Every stack, curb and support flashed, with work planned around production.' },
    ],
    serve: 'Offices, retail centers, warehouses, industrial facilities, churches and shops.',
    more: [
      { label: 'Commercial roof maintenance', href: '/commercial-roofing/maintenance/' },
      { label: 'Warehouse roofing', href: '/commercial-roofing/warehouses/' },
      { label: 'Office building roofing', href: '/commercial-roofing/office-buildings/' },
      { label: 'Retail roofing', href: '/commercial-roofing/retail/' },
      { label: 'Shopping center roofing', href: '/commercial-roofing/malls/' },
      { label: 'Church roofing', href: '/commercial-roofing/churches/' },
      { label: 'Shop & small business roofing', href: '/commercial-roofing/shops/' },
      { label: 'Property management roofing', href: '/commercial-roofing/property-managers/' },
      { label: 'All commercial roofing', href: '/commercial-roofing/' },
    ],
    cta: { label: 'Request a Roof Survey', href: '#roof-check' },
    proof: project(LA_90029_PROJECT, 'Recent project'),
  },
];
