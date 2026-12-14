import { clientIp, sameOrigin } from '@/lib/adminAuth';
import { pollsReady, saveEvent, tooMany } from '@/lib/polls';

// The "Why I'm here" pop-up's views, clicks and closes (components/widgets/WelcomeModal.jsx, usually sent with navigator.sendBeacon, so the body
// can arrive as text). Only the events in data/welcome.js are saved; no IP address is stored (it is used only for the in-memory limit).
//   { kind: 'welcome_shown' | 'welcome_click' | 'welcome_dismiss', value?, path, visitor }
export async function POST(request) {
  if (!(await sameOrigin())) return new Response(null, { status: 403 });
  if (!pollsReady()) return new Response(null, { status: 204 });
  if (tooMany(`track:${await clientIp()}`, 40, 60 * 1000)) return new Response(null, { status: 429 });
  let body;
  try {
    body = JSON.parse((await request.text()).slice(0, 2000));
  } catch {
    return new Response(null, { status: 400 });
  }
  try {
    const res = await saveEvent(body || {});
    return new Response(null, { status: res.ok ? 204 : 400 });
  } catch (err) {
    console.error('[track]', err.message);
    return new Response(null, { status: 502 });
  }
}
