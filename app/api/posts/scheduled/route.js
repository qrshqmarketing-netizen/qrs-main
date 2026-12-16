import { revalidateTag } from 'next/cache';
import { POSTS_TAG, addNewFilePosts } from '@/lib/postsStore';
import { updateReviewCount } from '@/lib/googleReviewCount';
import { runDrips } from '@/lib/drips';
import { notifyNewArticles } from '@/lib/newsletter';
import { runSms } from '@/lib/smsRun';

// Publishes scheduled articles on time (owner, October 30 2026). An article dated in the future goes live at 8:00 AM Pacific on its date
// (isLive in lib/postsStore.js; or the hour in PUBLISH_HOURS); this route, run by the daily Vercel Cron Jobs in vercel.json at those hours, refreshes the cached article list so
// the blog, the sitemap, the AI files and the article's own page show it right away instead of with the next hourly refresh. It changes no
// data. Who may run it: Vercel's cron (with CRON_SECRET set in Vercel, its `Authorization: Bearer` header is required), or a request with the
// setup check's x-leads-diagnostic header (the LEADS_SHEET_SECRET). Anything else is turned away. Running it again is harmless.
export const dynamic = 'force-dynamic';
export const maxDuration = 300; // the drip run can send up to 150 emails at about two a second

export async function GET(request) {
  const cronSecret = (process.env.CRON_SECRET || '').trim();
  const sheetSecret = (process.env.LEADS_SHEET_SECRET || '').trim();
  const fromCron = cronSecret ? request.headers.get('authorization') === `Bearer ${cronSecret}` : /vercel-cron/i.test(request.headers.get('user-agent') || '');
  const manual = Boolean(sheetSecret) && request.headers.get('x-leads-diagnostic') === sheetSecret;
  if (!fromCron && !manual) return Response.json({ ok: false, error: 'not allowed' }, { status: 401 });
  // A backup for instrumentation.js: add any new file article to the table before the refresh
  await addNewFilePosts().catch((err) => console.error('[posts] could not add the new file articles:', err.message));
  revalidateTag(POSTS_TAG, 'max'); // stale-while-revalidate: visitors keep getting the last good page while it refreshes (expire: 0 made failed refreshes a 500)
  // Every day, on the 8 AM run (not the 9 AM one): the Google review count (owner, November 3 2026: daily, was weekly; lib/googleReviewCount.js).
  // It commits only when the total changed. A failure is reported here and changes nothing.
  let reviewCount;
  if (!new URL(request.url).searchParams.get('at')) {
    reviewCount = await updateReviewCount().catch((e) => ({ updated: false, error: e.message }));
  }
  // The drip campaigns (owner, November 9 2026; lib/drips.js), on the 8 AM run only: enroll and send what is due. A failure changes nothing.
  let drips;
  if (!new URL(request.url).searchParams.get('at')) drips = await runDrips().catch((e) => ({ ok: false, error: e.message }));
  // The article newsletter (owner, November 12 2026; lib/newsletter.js): email each new article to the confirmed subscribers. It runs on both daily
  // runs (an article can go live at 8 or 9 AM), after the cache refresh above, and carries on where it stopped if a run ran out of budget.
  const newsletter = await notifyNewArticles().catch((e) => ({ ok: false, error: e.message }));
  // Text follow-ups after finished email campaigns (owner, December 16 2026; lib/smsRun.js), on both runs, after the drips so a lead that just
  // finished its emails is enrolled the same day. Texts go out only inside texting hours (weekdays 9 AM to 8 PM Pacific), so in winter the
  // 8 AM run only enrolls and the 9 AM run sends. With SMS_SENDING off it's a dry run. On Vercel Pro an hourly run would spread them out.
  const texts = await runSms().catch((e) => ({ ok: false, error: e.message }));
  return Response.json({ ok: true, refreshed: POSTS_TAG, ...(reviewCount && { reviewCount }), ...(drips && { drips }), newsletter, texts });
}
