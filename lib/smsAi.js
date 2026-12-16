// Claude drafts a reply to a text a lead sent (owner, December 16 2026). The draft is saved with status "draft"; a person reads it, edits it if
// needed and presses Send (/admin/texts/ and the lead's page). Nothing Claude writes is sent on its own.
// Needs ANTHROPIC_API_KEY in Vercel (Claude Console → API keys). Facts come from the chat assistant's own list (data/assistant.js), so both
// say the same things; the rules below keep a text short and inside what the site already claims.
import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPT } from '@/data/assistant';
import { BUSINESS, PHONE } from '@/data/site';
import { isCommercialLead } from '@/lib/drips';

export const aiReady = () => Boolean((process.env.ANTHROPIC_API_KEY || '').trim());
export const SMS_MODEL = 'claude-opus-5-5';

const FACTS = SYSTEM_PROMPT.slice(SYSTEM_PROMPT.indexOf('Facts you can rely on:'), SYSTEM_PROMPT.indexOf('\n\nRules:')).trim();

const SYSTEM = `You write text-message replies for ${BUSINESS.name} (QRS), a family-owned roofing contractor. A person on the QRS team reads every draft and sends it themselves, so write exactly the text to send, nothing else.

${FACTS}

How to write the reply:
- Plain text only, one to three short sentences, under 300 characters. No links unless the person asked for a page, no emoji, no hashtags, no signature block.
- Answer what they asked first, honestly and specifically. If the facts above don't answer it, say a roofer will call to go over it, and don't guess.
- Never give a price, a cost range, a response or arrival time, a lifespan in years, or a guarantee. Never promise a date or time: offer to set one up and say the team will confirm.
- Homes get a free roof evaluation. Commercial buildings, HOAs and property managers get a roofer-led roof survey: never call that survey free.
- Mention the warranty only as "a 10-year workmanship warranty (call for details)".
- If they want to book, ask for a day and time that works and say the team will confirm it. If they want a call, say someone will call them; the office number is ${PHONE}.
- If they seem upset, a leak is active, or water is coming in, give ${PHONE} first and say we'll call.
- If they say they're not interested, thank them politely in one short sentence and stop.
- Don't mention that you're an AI or that this is a draft. Don't ask for payment details or other sensitive information.
- Words QRS uses: homeowners are "homeowners"; QRS's own employees are "roofers"; never "subs" or "subcontractors".`;

const client = () => new Anthropic();

// thread: the sms_messages rows, oldest first. Returns { ok, text } or { ok: false, error }.
export async function draftReply({ lead, thread }) {
  if (!aiReady()) return { ok: false, error: 'Claude is not set up: add ANTHROPIC_API_KEY in Vercel.' };
  const history = (thread || []).filter((m) => m.status !== 'draft' && m.body).slice(-20);
  if (!history.some((m) => m.direction === 'in')) return { ok: false, error: 'There is no text from them to reply to yet.' };
  const about = [
    lead?.name && `Name: ${lead.name}`,
    `Kind of lead: ${lead && isCommercialLead(lead) ? 'commercial, HOA or property manager (offer the roofer-led roof survey)' : 'homeowner (offer the free roof evaluation)'}`,
    lead?.service && `What they asked for on the website: ${lead.service}`,
    lead?.roof_type && `Roof type they gave: ${lead.roof_type}`,
    lead?.status && `Where they are with us: ${lead.status}`,
  ]
    .filter(Boolean)
    .join('\n');
  const transcript = history.map((m) => `${m.direction === 'in' ? 'Them' : 'QRS'}: ${m.body}`).join('\n');
  try {
    const response = await client().beta.messages.create({
      model: SMS_MODEL,
      max_tokens: 4000,
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: SYSTEM,
      messages: [{ role: 'user', content: `About this person:\n${about}\n\nThe text conversation so far (oldest first):\n${transcript}\n\nWrite QRS's reply to their last text.` }],
    });
    if (response.stop_reason === 'refusal') return { ok: false, error: 'Claude didn’t write a draft for this one. Reply yourself.' };
    const text = response.content
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join(' ')
      .replace(/\s+/g, ' ')
      .replace(/^["“]|["”]$/g, '')
      .trim();
    if (!text) return { ok: false, error: 'Claude returned an empty draft.' };
    return { ok: true, text: text.slice(0, 480) };
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) return { ok: false, error: 'The Claude API key was refused. Check ANTHROPIC_API_KEY in Vercel.' };
    if (err instanceof Anthropic.RateLimitError) return { ok: false, error: 'Claude is busy right now. Try again in a minute.' };
    if (err instanceof Anthropic.APIError) return { ok: false, error: `Claude error ${err.status}.` };
    return { ok: false, error: 'Could not reach Claude.' };
  }
}
