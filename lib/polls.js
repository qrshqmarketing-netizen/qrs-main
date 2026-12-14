// Site polls and pop-up clicks (owner, December 14 2026; tables in scripts/supabase-polls.sql). Server side only.
// - The dashboard (/admin/polls/) writes polls and reads the totals.
// - Visitors answer without logging in (app/api/polls); a visitor is a random id from their browser, one answer per poll each.
// - The "Why I'm here" pop-up's views, clicks and closes are saved as site_events (app/api/track).
import { revalidateTag } from 'next/cache';
import { WELCOME_CHOICES, WELCOME_EVENTS } from '@/data/welcome';
import { dbConfigured, dbRequest } from '@/lib/supabase';

export const POLLS_TAG = 'polls';
export const PLACEMENTS = { articles: 'End of every blog article', site: 'Small card on any page (slides in after some scrolling)' };
export const MAX_OPTIONS = 8;
const OTHER_MAX = 140;

export const pollsReady = () => dbConfigured();
export const missingTables = (err) => /PGRST20[25]|does not exist|Could not find the (table|function)/i.test(err?.message || '');

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
const validId = (v) => /^[0-9a-f-]{36}$/i.test(String(v || ''));
export const validVisitor = (v) => /^[a-z0-9-]{8,64}$/i.test(String(v || ''));
const cleanPath = (p) => {
  const s = String(p || '').split(/[?#]/)[0];
  return /^\/[a-z0-9\-/._]*$/i.test(s) ? s.slice(0, 200) : null;
};
const optionId = () => Math.random().toString(36).slice(2, 8);

// ----- The team's side -----

// The dashboard form into a row, or { error }
export function cleanPollInput(body = {}) {
  const question = clean(body.question, 200);
  if (question.length < 5) return { error: 'Write the question (at least 5 characters).' };
  const seen = new Set();
  const options = (Array.isArray(body.options) ? body.options : [])
    .map((o) => ({ id: /^[a-z0-9]{3,12}$/i.test(o?.id || '') ? o.id : optionId(), label: clean(o?.label, 80) }))
    .filter((o) => o.label && !seen.has(o.label.toLowerCase()) && seen.add(o.label.toLowerCase()));
  if (options.length < 2) return { error: 'Give the poll at least 2 answers.' };
  if (options.length > MAX_OPTIONS) return { error: `A poll can have up to ${MAX_OPTIONS} answers.` };
  const placement = body.placement in PLACEMENTS ? body.placement : 'articles';
  const prefix = clean(body.path_prefix, 120);
  if (prefix && !/^\/[a-z0-9\-/]*$/i.test(prefix)) return { error: 'The page filter must be an address that starts with a slash, like /residential-roofing/.' };
  return {
    row: {
      question,
      description: clean(body.description, 300) || null,
      options,
      multiple: Boolean(body.multiple),
      allow_other: Boolean(body.allow_other),
      show_results: body.show_results !== false,
      placement,
      path_prefix: prefix ? (prefix.endsWith('/') ? prefix : `${prefix}/`) : null,
      active: Boolean(body.active),
    },
  };
}

const refresh = () => {
  try {
    revalidateTag(POLLS_TAG, 'max');
  } catch {} // outside a request (scripts): nothing cached to refresh
};

export async function listPolls() {
  const [polls, totals] = await Promise.all([
    dbRequest('polls?select=*&order=created_at.desc'),
    dbRequest('rpc/poll_response_totals', { method: 'POST', body: {} }),
  ]);
  const byPoll = new Map((totals || []).map((t) => [t.poll_id, t]));
  return (polls || []).map((p) => ({ ...p, responses: Number(byPoll.get(p.id)?.responses || 0), last_answer: byPoll.get(p.id)?.last_answer || null }));
}

export async function getPoll(id) {
  if (!validId(id)) return null;
  const rows = await dbRequest(`polls?id=eq.${id}&select=*`);
  return rows?.[0] || null;
}

export async function createPoll(body) {
  const { row, error } = cleanPollInput(body);
  if (error) return { ok: false, error };
  const rows = await dbRequest('polls', { method: 'POST', body: row, prefer: 'return=representation' });
  refresh();
  return { ok: true, id: rows?.[0]?.id };
}

export async function updatePoll(id, body) {
  if (!validId(id)) return { ok: false, error: 'Unknown poll.' };
  const { row, error } = cleanPollInput(body);
  if (error) return { ok: false, error };
  await dbRequest(`polls?id=eq.${id}`, { method: 'PATCH', body: { ...row, updated_at: new Date().toISOString() } });
  refresh();
  return { ok: true, id };
}

export async function setPollActive(id, active) {
  if (!validId(id)) return { ok: false, error: 'Unknown poll.' };
  await dbRequest(`polls?id=eq.${id}`, { method: 'PATCH', body: { active: Boolean(active), updated_at: new Date().toISOString() } });
  refresh();
  return { ok: true };
}

// Deletes the poll and every answer to it (on delete cascade)
export async function deletePoll(id) {
  if (!validId(id)) return { ok: false, error: 'Unknown poll.' };
  await dbRequest(`polls?id=eq.${id}`, { method: 'DELETE' });
  refresh();
  return { ok: true };
}

// A poll's answers: { total, options: [{ id, label, answers, pct }], other: [{ text, path, at }], pages: [{ path, answers }] }
export async function pollResults(poll) {
  const [counts, recent] = await Promise.all([
    dbRequest('rpc/poll_choice_counts', { method: 'POST', body: { p_poll: poll.id } }),
    dbRequest(`poll_responses?poll_id=eq.${poll.id}&select=other_text,path,created_at&order=created_at.desc&limit=1000`, { count: true }),
  ]);
  const total = recent.total;
  const byChoice = new Map((counts || []).map((c) => [c.choice, Number(c.answers)]));
  const options = poll.options.map((o) => {
    const answers = byChoice.get(o.id) || 0;
    return { ...o, answers, pct: total ? Math.round((answers / total) * 100) : 0 };
  });
  const other = recent.data.filter((r) => r.other_text).slice(0, 100).map((r) => ({ text: r.other_text, path: r.path, at: r.created_at }));
  const pageCounts = new Map();
  for (const r of recent.data) pageCounts.set(r.path || '', (pageCounts.get(r.path || '') || 0) + 1);
  const pages = [...pageCounts].map(([path, answers]) => ({ path, answers })).sort((a, b) => b.answers - a.answers).slice(0, 15);
  return { total, options, other, pages };
}

// Every answer as CSV rows (the dashboard's export)
export async function pollAnswers(poll) {
  return (await dbRequest(`poll_responses?poll_id=eq.${poll.id}&select=choices,other_text,path,created_at&order=created_at.asc&limit=20000`)) || [];
}

// The "Why I'm here" pop-up over the last `days` days
export async function welcomeStats(days = 30) {
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const [rows, pages] = await Promise.all([
    dbRequest('rpc/site_event_counts', { method: 'POST', body: { p_kind_prefix: 'welcome_', p_since: since } }),
    dbRequest('rpc/site_event_pages', { method: 'POST', body: { p_kind: 'welcome_shown', p_since: since } }),
  ]);
  const get = (kind, value = '') => (rows || []).find((r) => r.kind === kind && r.value === value);
  const shown = Number(get('welcome_shown')?.visitors || 0);
  const dismissed = Number(get('welcome_dismiss')?.visitors || 0);
  const choices = WELCOME_CHOICES.map((c) => {
    const clicks = Number(get('welcome_click', c.id)?.visitors || 0);
    return { ...c, clicks, pct: shown ? Math.round((clicks / shown) * 100) : 0 };
  });
  const clicked = choices.reduce((n, c) => n + c.clicks, 0);
  return {
    days,
    shown,
    clicked,
    dismissed,
    clickRate: shown ? Math.round((clicked / shown) * 100) : 0,
    choices,
    pages: (pages || []).map((p) => ({ path: p.path, views: Number(p.events) })).slice(0, 10),
  };
}

// ----- The visitors' side -----

// The newest active poll for a placement and page (cached; a dashboard save refreshes it)
export async function activePoll(placement, path) {
  if (!pollsReady() || !(placement in PLACEMENTS)) return null;
  const rows = await dbRequest(`polls?active=is.true&placement=eq.${placement}&select=id,question,description,options,multiple,allow_other,show_results,path_prefix&order=created_at.desc`, {
    fetchOptions: { next: { tags: [POLLS_TAG], revalidate: 300 } },
  });
  const page = cleanPath(path) || '/';
  return (rows || []).find((p) => !p.path_prefix || page.startsWith(p.path_prefix)) || null;
}

// A visitor's answer. Returns { ok, results? } or { ok: false, error }
export async function saveAnswer({ pollId, choices, other, path, visitor }) {
  if (!validId(pollId) || !validVisitor(visitor)) return { ok: false, error: 'bad' };
  const poll = (await dbRequest(`polls?id=eq.${pollId}&active=is.true&select=id,options,multiple,allow_other,show_results`))?.[0];
  if (!poll) return { ok: false, error: 'closed' };
  const ids = new Set(poll.options.map((o) => o.id));
  const picked = [...new Set((Array.isArray(choices) ? choices : []).map(String))].filter((c) => ids.has(c));
  const otherText = poll.allow_other ? clean(other, OTHER_MAX) : '';
  if (!picked.length && !otherText) return { ok: false, error: 'empty' };
  if (!poll.multiple && picked.length > 1) return { ok: false, error: 'bad' };
  if (otherText && /https?:|www\.|<|>/i.test(otherText)) return { ok: false, error: 'bad' };
  try {
    await dbRequest('poll_responses', {
      method: 'POST',
      body: { poll_id: poll.id, choices: picked, other_text: otherText || null, path: cleanPath(path), visitor },
      prefer: 'return=minimal',
    });
  } catch (err) {
    if (!/23505|duplicate/i.test(err.message)) throw err; // answered before: keep the first answer, show the results anyway
  }
  if (!poll.show_results) return { ok: true };
  const [counts, { total }] = await Promise.all([
    dbRequest('rpc/poll_choice_counts', { method: 'POST', body: { p_poll: poll.id } }),
    dbRequest(`poll_responses?poll_id=eq.${poll.id}&select=id&limit=1`, { count: true }),
  ]);
  const byChoice = new Map((counts || []).map((c) => [c.choice, Number(c.answers)]));
  return {
    ok: true,
    results: poll.options.map((o) => ({ id: o.id, pct: total ? Math.round(((byChoice.get(o.id) || 0) / total) * 100) : 0 })),
  };
}

// A pop-up view or click
export async function saveEvent({ kind, value, path, visitor }) {
  if (!WELCOME_EVENTS.includes(kind) || !validVisitor(visitor)) return { ok: false };
  const v = kind === 'welcome_click' ? (WELCOME_CHOICES.some((c) => c.id === value) ? value : null) : null;
  if (kind === 'welcome_click' && !v) return { ok: false };
  await dbRequest('site_events', { method: 'POST', body: { kind, value: v, path: cleanPath(path), visitor }, prefer: 'return=minimal' });
  return { ok: true };
}

// A small per-visitor limit in memory per server instance (like the search's), against scripts filling the tables
const hits = new Map();
export function tooMany(key, max, ms) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < ms);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) for (const k of [...hits.keys()].slice(0, hits.size - 5000)) hits.delete(k);
  return list.length > max;
}
