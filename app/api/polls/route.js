import { clientIp, sameOrigin } from '@/lib/adminAuth';
import { activePoll, pollsReady, saveAnswer, tooMany } from '@/lib/polls';

// Site polls for visitors (components/widgets/SitePoll.jsx). No login: a visitor is a random id from their browser, one answer per poll.
//   GET ?placement=articles|site&path=/blog/...  -> { poll } (the newest active poll for that page, or null)
//   POST { pollId, choices: [optionId], other?, path, visitor, website }  -> { ok, results? }   (website: a hidden field that only bots fill)
export async function GET(request) {
  const url = new URL(request.url);
  try {
    const poll = await activePoll(url.searchParams.get('placement'), url.searchParams.get('path'));
    return Response.json({ poll }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('[polls]', err.message);
    return Response.json({ poll: null });
  }
}

export async function POST(request) {
  if (!(await sameOrigin())) return Response.json({ ok: false }, { status: 403 });
  if (!pollsReady()) return Response.json({ ok: false }, { status: 503 });
  if (tooMany(`poll:${await clientIp()}`, 20, 60 * 60 * 1000)) return Response.json({ ok: false, error: 'busy' }, { status: 429 });
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (body?.website) return Response.json({ ok: true }); // the hidden field: a bot, thanked and ignored
  try {
    const res = await saveAnswer(body || {});
    return Response.json(res, { status: res.ok ? 200 : 400 });
  } catch (err) {
    console.error('[polls answer]', err.message);
    return Response.json({ ok: false }, { status: 502 });
  }
}
