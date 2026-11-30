'use client';

// The Roof Assistant's conversation, shared by the chat bubble (components/widgets/RoofAssistant.jsx) and the "Ask about your roof" section on the
// home page (components/home/HomeAssistant.jsx), so a chat started in one carries on in the other (owner, November 30 2026). One conversation per
// page load; the logic is the bubble's own, moved here unchanged: the AI endpoint first (the Supabase function, then the site's /api/chat/), the
// built-in answers from data/assistant.js when neither answers, one saved lead per chat.
import { ANSWERS, CHAT_ENDPOINT, CONTACT_ANSWERS, CONTACT_RE, FALLBACK_ANSWER, GREETING, SITE_CHAT_ENDPOINT, STARTERS } from '@/data/assistant';
import { currentAttribution } from '@/lib/attribution';

export const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Built-in answers (used when no AI endpoint is set, or it fails). `saved`: the backend has this chat's contact details.
function localReply(text, saved) {
  if (CONTACT_RE.test(text)) return { html: saved ? CONTACT_ANSWERS.saved : CONTACT_ANSWERS.notSaved, chips: [] };
  const t = text.toLowerCase();
  const hit = ANSWERS.find((entry) => entry.match.test(t));
  if (hit) return { html: hit.answer, chips: hit.chips === null ? STARTERS : hit.chips };
  return { html: FALLBACK_ANSWER, chips: STARTERS };
}

let nextId = 0;
let state = { messages: [], chips: [], typing: false };
const listeners = new Set();
const history = [];
let busy = false;
let started = false;
let leadSaved = false;

const emit = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
const add = (role, html) => emit({ messages: [...state.messages, { id: nextId++, role, html }] });

export const subscribe = (l) => (listeners.add(l), () => listeners.delete(l));
export const getSnapshot = () => state;
const EMPTY = { messages: [], chips: [], typing: false };
export const getServerSnapshot = () => EMPTY;

// The greeting, once per conversation. `quiet`: the home section starts with its own starter chips, without the two greeting messages.
export function startChat({ quiet = false } = {}) {
  if (started) return;
  started = true;
  if (quiet) return;
  add('bot', GREETING[0]);
  setTimeout(() => {
    add('bot', GREETING[1]);
    emit({ chips: STARTERS });
  }, 450);
}

export const isStarted = () => started;

export async function ask(question, shown) {
  if (busy || !question.trim()) return;
  busy = true;
  started = true;
  emit({ chips: [] });
  add('me', esc(shown || question));
  history.push({ role: 'user', content: question });
  emit({ typing: true });
  let reply;
  try {
    if (!CHAT_ENDPOINT) throw 0;
    // The Supabase function first (NEXT_PUBLIC_CHAT_ENDPOINT); if it can't be reached or isn't ready, the site's own /api/chat/ answers.
    // No second try once the first one saved a lead (it would be saved twice); the built-in answers cover that case.
    const payload = JSON.stringify({ messages: history, leadSaved, utm: currentAttribution() });
    const send = async (url) => {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload });
      return { res, data: await res.json().catch(() => ({})) };
    };
    let { res, data } = await send(CHAT_ENDPOINT).catch(() => ({ res: null, data: {} }));
    if ((!res || !res.ok || !data.reply) && !data?.leadSaved && res?.status !== 429 && CHAT_ENDPOINT !== SITE_CHAT_ENDPOINT) {
      ({ res, data } = await send(SITE_CHAT_ENDPOINT));
    }
    // The backend saves contact details even when the AI reply fails, and says so either way
    if (data.leadSaved) leadSaved = true;
    if (!res?.ok || !data.reply) throw 0;
    reply = { html: esc(String(data.reply)).replace(/\n/g, '<br>'), chips: [] };
  } catch {
    await new Promise((r) => setTimeout(r, 650 + Math.random() * 500));
    reply = localReply(question, leadSaved);
  }
  emit({ typing: false });
  add('bot', reply.html);
  history.push({ role: 'assistant', content: reply.html.replace(/<[^>]+>/g, '') });
  emit({ chips: reply.chips });
  busy = false;
}

// Clears the conversation (on screen, in memory and what's sent to the AI backend) and starts fresh
export function newChat({ quiet = false } = {}) {
  busy = false;
  started = false;
  history.length = 0;
  leadSaved = false;
  emit({ messages: [], chips: [], typing: false });
  startChat({ quiet });
}
