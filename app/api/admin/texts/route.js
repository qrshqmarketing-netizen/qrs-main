export const maxDuration = 120;
// POST from the dashboard's Texts page and the lead page (lib/sms.js). Admins only, from the site's own pages.
//   { action: 'send', phone, leadId?, body, draftId? }  send a text (a typed one, or an approved Claude draft, which is then removed)
//   { action: 'draft', phone, leadId? }                 ask Claude for a reply draft, saved for the team's OK
//   { action: 'discard', id }                           delete a draft
//   { action: 'consent', leadId }                       record that the person agreed to calls and texts (on the phone, in person)
//   { action: 'read', phone }                           mark their texts as read
//   { action: 'run' }                                   run the text series now (the daily runs do the same)
import { currentAdmin, sameOrigin } from '@/lib/adminAuth';
import { dbRequest } from '@/lib/supabase';
import { saveMessage, sendText, toE164 } from '@/lib/sms';
import { aiReady, draftReply } from '@/lib/smsAi';
import { markRead, threadView } from '@/lib/smsInbox';
import { runSms } from '@/lib/smsRun';

const fail = (status, error) => Response.json({ ok: false, error }, { status });
const UUID = /^[0-9a-f-]{36}$/i;
const missingTables = (err) => /PGRST205|PGRST204|relation .* does not exist|Could not find the table|contact_consent|sms_steps/i.test(err.message || '');

export async function POST(request) {
  if (!(await sameOrigin())) return fail(403, 'Not allowed.');
  const who = await currentAdmin();
  if (!who) return fail(401, 'Your session ended. Log in again.');
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, 'Bad request.');
  }
  const sentBy = who.name || who.email || 'Team';
  try {
    if (body?.action === 'send') {
      const view = await threadView({ leadId: body.leadId, phone: body.phone });
      if (!view) return fail(400, 'That isn’t a US mobile number.');
      const text = String(body.body || '').trim().slice(0, 1000);
      if (!text) return fail(400, 'Type a message first.');
      // A person may text someone who agreed to texts, or answer someone who texted us. Anyone else: call them, or record their consent first.
      if (!view.consent && !view.textedUs) return fail(400, 'No text consent on file for this person and they haven’t texted us. Call them, or record their consent first if they agreed on the phone.');
      const isDraft = body.draftId && UUID.test(body.draftId);
      const result = await sendText({ lead: view.lead, phone: view.phone, body: text, kind: isDraft ? 'ai' : 'manual', sentBy });
      if (!result.ok) return fail(400, result.error);
      if (isDraft) await dbRequest(`sms_messages?id=eq.${body.draftId}&status=eq.draft`, { method: 'DELETE' });
      return Response.json({ ok: true, live: result.live });
    }
    if (body?.action === 'draft') {
      if (!aiReady()) return fail(400, 'Claude is not set up: add ANTHROPIC_API_KEY in Vercel.');
      const view = await threadView({ leadId: body.leadId, phone: body.phone });
      if (!view) return fail(400, 'That isn’t a US mobile number.');
      const draft = await draftReply({ lead: view.lead, thread: view.messages });
      if (!draft.ok) return fail(400, draft.error);
      await saveMessage({ lead_id: view.lead?.id || null, phone: view.phone, direction: 'out', kind: 'ai', body: draft.text, status: 'draft' });
      return Response.json({ ok: true });
    }
    if (body?.action === 'discard') {
      if (!UUID.test(String(body.id))) return fail(400, 'Bad request.');
      await dbRequest(`sms_messages?id=eq.${body.id}&status=eq.draft`, { method: 'DELETE' });
      return Response.json({ ok: true });
    }
    if (body?.action === 'consent') {
      if (!UUID.test(String(body.leadId))) return fail(400, 'Bad request.');
      const day = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
      await dbRequest(`leads?id=eq.${body.leadId}`, { method: 'PATCH', body: { contact_consent: `team:${day} ${sentBy}`.slice(0, 60) } });
      return Response.json({ ok: true });
    }
    if (body?.action === 'read') {
      if (toE164(body.phone)) await markRead(body.phone);
      return Response.json({ ok: true });
    }
    if (body?.action === 'run') return Response.json(await runSms());
    return fail(400, 'Unknown action.');
  } catch (err) {
    console.error('[admin texts]', err.message);
    if (missingTables(err)) return fail(503, 'The text tables are not set up yet: run scripts/supabase-sms.sql once in the Supabase SQL Editor.');
    return fail(502, 'Supabase did not accept the change. Try again in a moment.');
  }
}
