// The visitor's random id for polls and the welcome pop-up (lib/polls.js): made once in this browser and kept in localStorage. It isn't tied
// to a name, an email or a cookie; it only lets the server count one answer per visitor. Browser only.
import { local } from '@/lib/storage';

const KEY = 'qrs-visitor';

export function visitorId() {
  let id = local.get(KEY);
  if (!id || !/^[a-z0-9-]{8,64}$/i.test(id)) {
    id = (globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`).toLowerCase();
    local.set(KEY, id);
  }
  return id;
}

// Saves a pop-up event without holding up a click that leaves the page (sendBeacon when it can)
export function sendSiteEvent(kind, value) {
  const body = JSON.stringify({ kind, value, path: window.location.pathname, visitor: visitorId() });
  try {
    if (navigator.sendBeacon?.('/api/track/', new Blob([body], { type: 'text/plain' }))) return;
  } catch {}
  fetch('/api/track/', { method: 'POST', body, keepalive: true }).catch(() => {});
}
