// Texts after an email campaign runs out (owner, December 16 2026): a campaign can have a text series (campaigns.sms_steps) that starts once a
// lead has had every email of the campaign. Runs on the daily cron (app/api/posts/scheduled) and from "Run now" at /admin/texts/.
//  1. enroll: leads whose email series in that campaign is completed, still in the campaign's status, with consent on file, a US number, not
//     opted out, and not texted by this campaign before. The first text is due after the first step's delay.
//  2. send what is due, only within texting hours, at most one automated text per number a day; a lead whose status changed is stopped, one who
//     texted us back since enrolling is marked replied (the team takes it from there), one who texted STOP is opted out.
// With SMS_SENDING off it is a dry run: enrollments happen and the texts are saved as "dry-run", nothing goes to Twilio.
import { getCampaign } from '@/lib/drips';
import { dbRequest } from '@/lib/supabase';
import { hasConsent, inTextingHours, renderSms, sendText, sendingOn, toE164, twilioReady } from '@/lib/sms';

const DAY = 864e5;
const SLACK = 2 * 3600e3;
const MAX_PER_RUN = 100;
// values are URL-encoded: a "+" in a phone number would otherwise be read as a space
const inList = (ids) => `(${ids.map((i) => `"${encodeURIComponent(i)}"`).join(',')})`;

export async function runSms({ now = new Date(), max = MAX_PER_RUN } = {}) {
  const report = { ok: true, live: sendingOn(), twilio: twilioReady(), inHours: inTextingHours(now), enrolled: 0, sent: 0, dryRun: 0, stopped: 0, replied: 0, optedOut: 0, completed: 0, waiting: 0, failed: 0, skippedNoConsent: 0, errors: [] };
  const campaigns = ((await dbRequest('campaigns?active=is.true&select=id,name,audience_status,sms_steps')) || []).filter((c) => Array.isArray(c.sms_steps) && c.sms_steps.length);
  report.campaigns = campaigns.length;
  if (!campaigns.length) return report;
  const suppressed = new Set(((await dbRequest('phone_suppressions?select=phone&limit=50000')) || []).map((r) => r.phone));
  const t = now.getTime();

  for (const c of campaigns) {
    // 1. enroll the leads that finished the emails
    const done = (await dbRequest(`campaign_enrollments?campaign_id=eq.${c.id}&state=eq.completed&select=lead_id,last_sent_at&limit=5000`)) || [];
    const already = new Set(((await dbRequest(`sms_enrollments?campaign_id=eq.${c.id}&select=lead_id&limit=20000`)) || []).map((e) => e.lead_id));
    const todo = done.filter((d) => !already.has(d.lead_id));
    for (let i = 0; i < todo.length; i += 200) {
      const chunk = todo.slice(i, i + 200);
      const leads = new Map(((await dbRequest(`leads?id=in.${inList(chunk.map((d) => d.lead_id))}&select=id,phone,status,contact_consent`)) || []).map((l) => [l.id, l]));
      const rows = [];
      for (const d of chunk) {
        const lead = leads.get(d.lead_id);
        const phone = toE164(lead?.phone);
        if (!lead || lead.status !== c.audience_status || !phone || suppressed.has(phone)) continue;
        if (!hasConsent(lead)) {
          report.skippedNoConsent++;
          continue;
        }
        const from = d.last_sent_at ? new Date(d.last_sent_at).getTime() : t;
        rows.push({ campaign_id: c.id, lead_id: lead.id, phone, step: 0, next_send_at: new Date(Math.max(from + (c.sms_steps[0].delay_days || 0) * DAY - SLACK, t)).toISOString() });
      }
      if (rows.length) await dbRequest('sms_enrollments?on_conflict=campaign_id,lead_id', { method: 'POST', body: rows, prefer: 'resolution=ignore-duplicates' });
      report.enrolled += rows.length;
    }
  }

  // 2. send what is due, inside texting hours only
  if (!report.inHours) return { ...report, note: 'Outside texting hours: nothing sent this run.' };
  const due = (await dbRequest(`sms_enrollments?state=eq.active&next_send_at=lte.${now.toISOString()}&select=*&order=next_send_at.asc&limit=${max}`)) || [];
  if (!due.length) return report;
  const byId = new Map(campaigns.map((c) => [c.id, c]));
  const people = new Map(((await dbRequest(`leads?id=in.${inList([...new Set(due.map((d) => d.lead_id))])}&select=id,name,phone,status,contact_consent`)) || []).map((l) => [l.id, l]));
  const phones = [...new Set(due.map((d) => d.phone))];
  const since = new Date(t - DAY + SLACK).toISOString();
  // numbers that got an automated text in the last day, and numbers that texted us
  const recent = new Set(((await dbRequest(`sms_messages?phone=in.${inList(phones)}&direction=eq.out&kind=eq.series&created_at=gte.${since}&select=phone`)) || []).map((r) => r.phone));
  const inbound = (await dbRequest(`sms_messages?phone=in.${inList(phones)}&direction=eq.in&select=phone,created_at&order=created_at.desc&limit=5000`)) || [];
  const lastIn = new Map();
  for (const m of inbound) if (!lastIn.has(m.phone)) lastIn.set(m.phone, new Date(m.created_at).getTime());

  for (const e of due) {
    const c = byId.get(e.campaign_id) || (await getCampaign(e.campaign_id));
    const lead = people.get(e.lead_id);
    const patch = (body) => dbRequest(`sms_enrollments?id=eq.${e.id}`, { method: 'PATCH', body });
    if (!c || !lead || lead.status !== c.audience_status || !hasConsent(lead)) {
      await patch({ state: 'stopped' });
      report.stopped++;
      continue;
    }
    if (suppressed.has(e.phone)) {
      await patch({ state: 'opted_out' });
      report.optedOut++;
      continue;
    }
    if ((lastIn.get(e.phone) || 0) > new Date(e.created_at).getTime()) {
      await patch({ state: 'replied' });
      report.replied++;
      continue;
    }
    const step = c.sms_steps?.[e.step];
    if (!step) {
      await patch({ state: 'completed' });
      report.completed++;
      continue;
    }
    if (recent.has(e.phone)) {
      await patch({ next_send_at: new Date(t + DAY - SLACK).toISOString() });
      report.waiting++;
      continue;
    }
    const result = await sendText({ lead, phone: e.phone, body: renderSms(step.body, lead), kind: 'series', campaignId: c.id, step: e.step });
    if (result.ok) {
      recent.add(e.phone);
      const next = c.sms_steps[e.step + 1];
      await patch(next ? { step: e.step + 1, last_sent_at: now.toISOString(), next_send_at: new Date(t + (next.delay_days || 0) * DAY - SLACK).toISOString(), last_error: null } : { step: e.step + 1, last_sent_at: now.toISOString(), state: 'completed', last_error: null });
      if (result.live) report.sent++;
      else report.dryRun++;
      if (!next) report.completed++;
    } else {
      const permanent = /STOP|isn’t a US/.test(result.error || '') || (result.status >= 400 && result.status < 500 && result.status !== 429);
      await patch({ last_error: String(result.error).slice(0, 300), ...(permanent && { state: 'failed' }) });
      if (permanent) report.failed++;
      report.errors.push(String(result.error).slice(0, 120));
      if (result.status === 429) break;
    }
  }
  report.errors = [...new Set(report.errors)].slice(0, 5);
  return report;
}
