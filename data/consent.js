// The consent wording shown under every lead form (owner, December 16 2026, for the text follow-ups; components/ui/ContactConsent.jsx).
// Each form sends CONSENT_VERSION with the lead, and the lead is saved with it (leads.contact_consent = "form:<version>"), so the team can tell
// which wording a person agreed to. Change the wording → give it a new version and add the old one to CONSENT_VERSIONS (still accepted).
// Have the business's attorney review any change: automated texts and calls rely on this consent (TCPA).
export const CONSENT_VERSION = '2026-12-16';
export const CONSENT_VERSIONS = ['2026-12-16'];
export const CONSENT_TEXT =
  'By submitting, you agree QRS may contact you by phone, text or email about your request and related roofing services, including with automated technology and prerecorded or AI-generated voice. Msg frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent isn’t required to do business with us. See our';
