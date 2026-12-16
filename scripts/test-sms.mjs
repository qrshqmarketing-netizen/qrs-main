// Tests for the text follow-ups (lib/sms.js, lib/smsRun.js), with stand-ins for Supabase and Twilio (no network, nothing sent).
// Run: npm run sms:test
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

process.env.SUPABASE_URL = 'https://stub.supabase.co';
process.env.SUPABASE_SECRET_KEY = 'sb_secret_stub';
process.env.TWILIO_ACCOUNT_SID = 'ACtest';
process.env.TWILIO_AUTH_TOKEN = 'test-token';
process.env.TWILIO_MESSAGING_SERVICE_SID = 'MGtest';

// ---------- a tiny in-memory PostgREST: eq, neq, in, lte, gte, is.null, is.true, not.is.null, select, order, limit; GET POST PATCH DELETE
const db = { leads: [], campaigns: [], campaign_enrollments: [], sms_enrollments: [], sms_messages: [], phone_suppressions: [] };
const twilioCalls = [];
const unq = (v) => v.replace(/^"|"$/g, '');
function match(row, key, expr) {
  const v = row[key];
  const [op, ...rest] = expr.split('.');
  const arg = decodeURIComponent(rest.join('.'));
  if (op === 'eq') return String(v) === arg || (arg === 'true' && v === true);
  if (op === 'neq') return String(v) !== arg;
  if (op === 'in') return arg.slice(1, -1).split(',').map(unq).includes(String(v));
  if (op === 'lte') return String(v) <= arg;
  if (op === 'gte') return String(v) >= arg;
  if (op === 'is') return arg === 'null' ? v == null : arg === 'true' ? v === true : v === false;
  if (op === 'not') return !match(row, key, rest.join('.'));
  throw new Error(`stub: unknown filter ${expr}`);
}
function query(table, params) {
  let rows = db[table];
  let order;
  let limit = Infinity;
  for (const [k, v] of params) {
    if (k === 'select' || k === 'on_conflict') continue;
    if (k === 'order') order = v;
    else if (k === 'limit') limit = Number(v);
    else rows = rows.filter((r) => match(r, k, v));
  }
  if (order) {
    const [col, dir] = order.split('.');
    rows = [...rows].sort((a, b) => (String(a[col]) < String(b[col]) ? -1 : 1) * (dir === 'desc' ? -1 : 1));
  }
  return rows.slice(0, limit);
}
globalThis.fetch = async (url, init = {}) => {
  const u = new URL(url);
  if (u.hostname === 'api.twilio.com') {
    const form = new URLSearchParams(init.body);
    twilioCalls.push(Object.fromEntries(form));
    return new Response(JSON.stringify({ sid: `SM${randomUUID().replace(/-/g, '')}`, status: 'queued' }), { status: 201 });
  }
  const table = u.pathname.replace('/rest/v1/', '');
  if (!db[table]) return new Response(`{"code":"PGRST205","message":"Could not find the table ${table}"}`, { status: 404 });
  const params = [...u.searchParams.entries()];
  const method = init.method || 'GET';
  const ok = (data, status = 200) => new Response(data === null ? null : JSON.stringify(data), { status });
  if (method === 'GET') return ok(query(table, params));
  if (method === 'POST') {
    const defaults = table === 'sms_enrollments' ? { state: 'active', step: 0 } : {}; // the table's column defaults
    const list = [].concat(JSON.parse(init.body)).map((r) => ({ id: randomUUID(), created_at: new Date().toISOString(), ...defaults, ...r }));
    const conflict = u.searchParams.get('on_conflict');
    const added = list.filter((r) => !conflict || !db[table].some((x) => conflict.split(',').every((c) => x[c] === r[c])));
    db[table].push(...added);
    return ok(/representation/.test(init.headers?.Prefer || '') ? added : null, 201);
  }
  if (method === 'PATCH') {
    const rows = query(table, params);
    for (const r of rows) Object.assign(r, JSON.parse(init.body));
    return ok(null, 204);
  }
  if (method === 'DELETE') {
    const rows = new Set(query(table, params));
    db[table] = db[table].filter((r) => !rows.has(r));
    return ok(null, 204);
  }
  throw new Error('stub: method');
};

const sms = await import('../lib/sms.js');
const { runSms } = await import('../lib/smsRun.js');
let passed = 0;
const test = async (name, fn) => {
  await fn();
  passed++;
  console.log(`ok   ${name}`);
};

await test('phone numbers become E.164, other numbers are refused', () => {
  assert.equal(sms.toE164('(310) 555-1234'), '+13105551234');
  assert.equal(sms.toE164('1-310-555-1234'), '+13105551234');
  assert.equal(sms.toE164('555-1234'), '');
  assert.equal(sms.toE164('+44 20 7946 0958'), '');
});

await test('STOP, START and HELP are recognized; other words are not', () => {
  for (const w of ['STOP', 'stop.', 'Unsubscribe', 'quit']) assert.equal(sms.keywordOf(w), 'stop');
  assert.equal(sms.keywordOf('START'), 'start');
  assert.equal(sms.keywordOf('help'), 'help');
  assert.equal(sms.keywordOf('please stop by tuesday'), '');
});

await test('a series text names QRS, fills the first name and ends with the opt-out line', () => {
  const t = sms.renderSms('Hi {first_name}, still want a roofer to look? Call {phone}.', { name: 'maria lopez' });
  assert.match(t, /^QRS Roofing: Hi Maria,/);
  assert.match(t, /\(310\) 340-1643/);
  assert.match(t, /Reply STOP to opt out\.$/);
  assert.equal(sms.renderSms('Quality Roofing here. Reply STOP to opt out.', {}), 'Quality Roofing here. Reply STOP to opt out.');
});

await test('texting hours: weekdays 9 AM to 8 PM Pacific only', () => {
  assert.equal(sms.inTextingHours(new Date('2026-12-16T18:00:00Z')), true); // Wed 10 AM PST
  assert.equal(sms.inTextingHours(new Date('2026-12-16T16:30:00Z')), false); // Wed 8:30 AM PST
  assert.equal(sms.inTextingHours(new Date('2026-12-17T04:30:00Z')), false); // Wed 8:30 PM PST
  assert.equal(sms.inTextingHours(new Date('2026-12-19T19:00:00Z')), false); // Saturday
});

await test('Twilio signatures: a signed request passes, a changed one fails', () => {
  const params = { From: '+13105551234', Body: 'Yes please', MessageSid: 'SM1' };
  const url = 'https://qualityroofingspecialists.com/api/sms/inbound/';
  const sig = sms.twilioSignature(url, params, 'test-token');
  const req = (s) => ({ url, headers: new Headers({ 'x-twilio-signature': s, host: 'qualityroofingspecialists.com' }) });
  assert.equal(sms.validTwilioRequest(req(sig), params), true);
  assert.equal(sms.validTwilioRequest(req(sig), { ...params, Body: 'changed' }), false);
  assert.equal(sms.validTwilioRequest(req(''), params), false);
});

// ---------- the run
const campaign = { id: randomUUID(), name: 'New leads', audience_status: 'new', active: true, steps: [{ delay_days: 0, subject: 'a', body: 'b' }], sms_steps: [{ delay_days: 0, body: 'Hi {first_name}, still want a roofer to look at your roof? Call {phone}.' }, { delay_days: 3, body: 'Last check-in from QRS.' }] };
db.campaigns.push(campaign);
const lead = (name, phone, consent, status = 'new') => {
  const l = { id: randomUUID(), name, phone, status, contact_consent: consent, created_at: new Date().toISOString() };
  db.leads.push(l);
  db.campaign_enrollments.push({ id: randomUUID(), campaign_id: campaign.id, lead_id: l.id, email: `${name}@x.com`, state: 'completed', last_sent_at: '2026-12-10T16:00:00Z' });
  return l;
};
const ana = lead('Ana', '(310) 555-0001', 'form:2026-12-16');
const ben = lead('Ben', '(310) 555-0002', null); // no consent: never texted
const cal = lead('Cal', '(310) 555-0003', 'form:2026-12-16');
const dee = lead('Dee', '(310) 555-0004', 'team:2026-12-16 Steve', 'won'); // moved on: not texted
db.phone_suppressions.push({ phone: '+13105550003', reason: 'stop' }); // Cal texted STOP before
const wed10 = new Date('2026-12-16T18:00:00Z');

await test('dry run: only leads with consent, still in the status and not opted out are enrolled; nothing goes to Twilio', async () => {
  const r = await runSms({ now: wed10 });
  assert.equal(r.live, false);
  assert.equal(r.enrolled, 1);
  assert.equal(r.skippedNoConsent, 1);
  assert.equal(r.dryRun, 1);
  assert.equal(twilioCalls.length, 0);
  const sent = db.sms_messages.filter((m) => m.direction === 'out');
  assert.equal(sent.length, 1);
  assert.equal(sent[0].phone, '+13105550001');
  assert.equal(sent[0].status, 'dry-run');
  assert.match(sent[0].body, /^QRS Roofing: Hi Ana,.*Reply STOP to opt out\.$/);
  assert.ok(!db.sms_enrollments.some((e) => e.lead_id === ben.id || e.lead_id === cal.id || e.lead_id === dee.id));
});

await test('outside texting hours a run enrolls but sends nothing', async () => {
  const before = db.sms_messages.length;
  const r = await runSms({ now: new Date('2026-12-19T19:00:00Z') });
  assert.equal(r.inHours, false);
  assert.equal(db.sms_messages.length, before);
});

await test('live sending goes to Twilio with the messaging service and the status callback', async () => {
  process.env.SMS_SENDING = 'on';
  const e = db.sms_enrollments.find((x) => x.lead_id === ana.id);
  e.next_send_at = '2026-12-16T00:00:00Z'; // the second text is due
  const r = await runSms({ now: new Date('2026-12-21T18:00:00Z') });
  assert.equal(r.live, true);
  assert.equal(r.sent, 1);
  assert.equal(twilioCalls.length, 1);
  assert.equal(twilioCalls[0].To, '+13105550001');
  assert.equal(twilioCalls[0].MessagingServiceSid, 'MGtest');
  assert.match(twilioCalls[0].StatusCallback, /\/api\/sms\/status\/$/);
  assert.equal(e.state, 'completed');
});

await test('a lead who texts back is handed to the team: no more automated texts', async () => {
  const eva = lead('Eva', '(310) 555-0005', 'form:2026-12-16');
  await runSms({ now: new Date('2026-12-21T18:00:00Z') }); // enrolls Eva and sends her first text
  const e = db.sms_enrollments.find((x) => x.lead_id === eva.id);
  assert.equal(e.step, 1);
  db.sms_messages.push({ id: randomUUID(), created_at: new Date(Date.now() + 1000).toISOString(), phone: '+13105550005', direction: 'in', body: 'Tuesday works', status: 'received' });
  e.next_send_at = '2026-12-01T00:00:00Z';
  const calls = twilioCalls.length;
  const r = await runSms({ now: new Date('2026-12-24T18:00:00Z') });
  assert.equal(r.replied, 1);
  assert.equal(e.state, 'replied');
  assert.equal(twilioCalls.length, calls);
});

await test('sendText refuses a number that texted STOP', async () => {
  const r = await sms.sendText({ phone: '+13105550003', body: 'hello' });
  assert.equal(r.ok, false);
  assert.match(r.error, /STOP/);
});

await test('STOP opts the number out and stops its series', async () => {
  const fay = lead('Fay', '(310) 555-0006', 'form:2026-12-16');
  db.sms_enrollments.push({ id: randomUUID(), created_at: new Date().toISOString(), campaign_id: campaign.id, lead_id: fay.id, phone: '+13105550006', step: 1, state: 'active', next_send_at: '2026-12-01T00:00:00Z' });
  await sms.suppress('+13105550006', 'stop');
  assert.equal(db.sms_enrollments.find((x) => x.lead_id === fay.id).state, 'opted_out');
  assert.equal(await sms.isSuppressed('+13105550006'), true);
  await sms.unsuppress('+13105550006');
  assert.equal(await sms.isSuppressed('+13105550006'), false);
});

console.log(`\n${passed} tests passed`);
