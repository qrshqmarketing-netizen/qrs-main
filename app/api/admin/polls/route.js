import { isAdmin, sameOrigin } from '@/lib/adminAuth';
import { createPoll, deletePoll, missingTables, setPollActive, updatePoll } from '@/lib/polls';

// POST from /admin/polls/ (lib/polls.js). Admins only, from the site's own pages.
//   { action: 'create', poll } | { action: 'update', id, poll } | { action: 'active', id, active } | { action: 'delete', id }
const fail = (status, error) => Response.json({ ok: false, error }, { status });

export async function POST(request) {
  if (!(await sameOrigin())) return fail(403, 'Not allowed.');
  if (!(await isAdmin())) return fail(401, 'Your session ended. Log in again.');
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, 'Bad request.');
  }
  try {
    let res;
    if (body?.action === 'create') res = await createPoll(body.poll);
    else if (body?.action === 'update') res = await updatePoll(body.id, body.poll);
    else if (body?.action === 'active') res = await setPollActive(body.id, body.active);
    else if (body?.action === 'delete') res = await deletePoll(body.id);
    else return fail(400, 'Unknown action.');
    return res.ok ? Response.json(res) : fail(400, res.error);
  } catch (err) {
    console.error('[admin polls]', err.message);
    return fail(502, missingTables(err) ? 'The poll tables are not set up yet: run scripts/supabase-polls.sql in the Supabase SQL Editor.' : 'Supabase did not accept the change. Try again in a moment.');
  }
}
