// The dashboard's view of the texts (/admin/texts/ and the lead page). Server-side only.
import { dbRequest } from '@/lib/supabase';
import { hasConsent, isSuppressed, leadForPhone, threadFor, toE164 } from '@/lib/sms';

const UUID = /^[0-9a-f-]{36}$/i;
const inList = (ids) => `(${ids.map((i) => `"${i}"`).join(',')})`;

// One row per number, newest conversation first: the last message, how many texts from them are unread, whether a Claude draft is waiting
export async function listThreads({ limit = 60 } = {}) {
  const rows = (await dbRequest('sms_messages?select=id,created_at,lead_id,phone,direction,kind,body,status,read_at&order=created_at.desc&limit=1500')) || [];
  const threads = new Map();
  for (const m of rows) {
    let t = threads.get(m.phone);
    if (!t) {
      t = { phone: m.phone, leadId: m.lead_id, last: m, unread: 0, draft: false };
      threads.set(m.phone, t);
    }
    if (!t.leadId && m.lead_id) t.leadId = m.lead_id;
    if (m.direction === 'in' && !m.read_at) t.unread++;
    if (m.status === 'draft') t.draft = true;
  }
  const list = [...threads.values()].slice(0, limit);
  const ids = [...new Set(list.map((t) => t.leadId).filter((id) => id && UUID.test(id)))];
  const leads = ids.length ? new Map(((await dbRequest(`leads?id=in.${inList(ids)}&select=id,name,status`)) || []).map((l) => [l.id, l])) : new Map();
  return list.map((t) => ({ ...t, lead: leads.get(t.leadId) || null }));
}

// Everything the thread view needs for one person: by lead (the lead page) or by number (the inbox)
export async function threadView({ leadId, phone }) {
  let lead = null;
  if (leadId && UUID.test(leadId)) lead = (await dbRequest(`leads?id=eq.${leadId}&select=id,name,phone,email,status,service,contact_consent&limit=1`))?.[0] || null;
  const number = toE164(phone || lead?.phone);
  if (!lead && number) lead = await leadForPhone(number);
  if (!number) return null;
  const messages = lead ? await threadFor({ leadId: lead.id }).then(async (byLead) => {
    // texts saved before the number was matched to the lead are under the number only
    const byPhone = await threadFor({ phone: number });
    const seen = new Set(byLead.map((m) => m.id));
    return [...byLead, ...byPhone.filter((m) => !seen.has(m.id))].sort((a, b) => a.created_at.localeCompare(b.created_at));
  }) : await threadFor({ phone: number });
  const suppressed = await isSuppressed(number);
  const textedUs = messages.some((m) => m.direction === 'in');
  return { phone: number, lead, messages, suppressed, consent: hasConsent(lead), textedUs };
}

export async function markRead(phone) {
  const number = toE164(phone);
  if (!number) return;
  await dbRequest(`sms_messages?phone=eq.${encodeURIComponent(number)}&direction=eq.in&read_at=is.null`, { method: 'PATCH', body: { read_at: new Date().toISOString() } });
}

export async function unreadCount() {
  const res = await dbRequest('sms_messages?direction=eq.in&read_at=is.null&select=id&limit=1', { count: true });
  return res.total || 0;
}
