import { isAdmin } from '@/lib/adminAuth';
import { getPoll, pollAnswers } from '@/lib/polls';

// Every answer to one poll as a CSV download (/admin/polls/<id>/ → Export). Admins only.
export const dynamic = 'force-dynamic';

const cell = (v) => {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // a spreadsheet would run it as a formula
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET(request) {
  if (!(await isAdmin())) return new Response('Not allowed.', { status: 401 });
  const id = new URL(request.url).searchParams.get('id');
  let poll, rows;
  try {
    poll = await getPoll(id);
    if (!poll) return new Response('Unknown poll.', { status: 404 });
    rows = await pollAnswers(poll);
  } catch (err) {
    console.error('[admin polls export]', err.message);
    return new Response('Could not read the answers.', { status: 502 });
  }
  const label = new Map(poll.options.map((o) => [o.id, o.label]));
  const csv = ['answered,answer,other,page', ...rows.map((r) => [r.created_at, (r.choices || []).map((c) => label.get(c) || c).join('; '), r.other_text, r.path].map(cell).join(','))].join('\n');
  return new Response(csv + '\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="poll-answers.csv"', 'Cache-Control': 'no-store' } });
}
