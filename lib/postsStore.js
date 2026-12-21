// Where the blog articles live. The articles are rows of the Supabase `posts` table (scripts/supabase-posts.sql), edited in the dashboard at
// /admin/; the articles in data/blog/posts.js are the fallback for when Supabase isn't set up, can't be reached while the site builds, or has no
// published article yet. Server-side only.
//
// The site stays pre-built (fast, and the same for search engines): pages read the published articles through a cached request tagged
// "posts", which the dashboard refreshes after every save (revalidateTag in lib/adminActions.js), and which also refreshes itself hourly.
import { cache } from 'react';
import { BLOG_POSTS as FILE_POSTS } from '@/data/blog/posts';
import { dbConfigured, dbRequest } from '@/lib/supabase';
import { RETIRED_POSTS } from '@/data/redirects';

export const POSTS_TAG = 'posts';
export const HOME_SLOTS = 3; // the featured spots on the home page's article grid

// ---------- rows <-> articles ----------

const blank = (v) => (v === undefined || v === null || v === '' ? undefined : v);

// A table row as the article the site pages use (the shape described at the top of data/blog/posts.js), plus status and homeSlot
export const fromRow = (r) => ({
  slug: r.slug,
  title: r.title,
  keyword: r.keyword,
  topics: r.topics || [],
  metaTitle: r.meta_title,
  metaDescription: r.meta_description,
  datePublished: r.date_published,
  dateModified: blank(r.date_modified),
  excerpt: r.excerpt || '',
  image: blank(r.image),
  imageAlt: blank(r.image_alt),
  cardImage: blank(r.card_image),
  heroImage: blank(r.hero_image),
  intro: r.intro || [],
  sections: r.sections || [],
  faqs: r.faqs || [],
  closing: blank(r.closing),
  related: r.related || [],
  author: blank(r.author),
  noindex: r.noindex ? true : undefined,
  status: r.status,
  homeSlot: r.home_slot || null,
  createdAt: r.created_at || undefined, // when the row was added: decides whether a future date means "scheduled" (isLive below)
});

const orNull = (v) => (v === undefined || v === null || v === '' ? null : v);

export const toRow = (p) => ({
  slug: p.slug,
  title: p.title,
  keyword: p.keyword,
  topics: p.topics || [],
  meta_title: p.metaTitle,
  meta_description: p.metaDescription,
  date_published: p.datePublished,
  date_modified: orNull(p.dateModified),
  excerpt: p.excerpt || '',
  image: orNull(p.image),
  image_alt: orNull(p.imageAlt),
  card_image: orNull(p.cardImage),
  hero_image: orNull(p.heroImage),
  intro: p.intro || [],
  sections: p.sections || [],
  faqs: p.faqs || [],
  closing: p.closing || null,
  related: p.related || [],
  author: orNull(p.author),
  noindex: Boolean(p.noindex),
  status: p.status === 'published' ? 'published' : 'draft',
  home_slot: p.homeSlot || null,
});

// ---------- what the site shows ----------

// New articles added to data/blog/posts.js go live on their own (no dashboard login, no Import button): the first time a server reads the
// articles on a new server (instrumentation.js) or at POST /api/posts/sync/ or the daily cron, any file article that isn't in the table yet is added as published. It never overwrites an
// article that is already there (edits in the dashboard are safe), and an article deleted in the dashboard stays deleted: its slug is kept in
// the site_content row DELETED_POSTS_KEY and skipped here. Any failure is logged once and ignored; the site just reads what is there.
const DELETED_POSTS_KEY = 'deleted_posts';
let synced = null;
// Also run by POST /api/posts/sync/ (app/api/posts/sync/route.js), which reports an error instead of only logging it.
export async function addNewFilePosts() {
  // Only the live site adds articles; a preview deployment (another branch) must never publish to the shared table
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') return 0;
  const [rows, deletedRows] = await Promise.all([
    dbRequest('posts?select=slug', { fetchOptions: { cache: 'no-store' } }),
    dbRequest(`site_content?key=eq.${DELETED_POSTS_KEY}&select=value`, { fetchOptions: { cache: 'no-store' } }).catch(() => []),
  ]);
  const have = new Set(rows.map((r) => r.slug));
  const deleted = new Set(Array.isArray(deletedRows?.[0]?.value) ? deletedRows[0].value : []);
  const fresh = FILE_POSTS.filter((p) => !have.has(p.slug) && !deleted.has(p.slug));
  if (!fresh.length) return 0;
  const base = Date.now();
  await dbRequest('posts?on_conflict=slug', {
    method: 'POST',
    body: fresh.map((p, i) => ({ ...toRow({ ...p, status: 'published' }), created_at: new Date(base - i * 1000).toISOString() })),
    prefer: 'resolution=ignore-duplicates,return=minimal',
    fetchOptions: { cache: 'no-store' },
  });
  console.log(`[posts] added ${fresh.length} new article(s) from the site files:`, fresh.map((p) => p.slug).join(', '));
  return fresh.length;
}
// Run once per server from instrumentation.js (at server start, outside any page render), never from a page: its uncached requests made
// pre-built pages fail with "Page changed from static to dynamic at runtime" (500) on their first render after each deploy (November 4 2026).
export const syncFilePostsOnce = () =>
  (synced ??= addNewFilePosts().catch((err) => {
    console.error('[posts] could not add the new file articles:', err.message);
    return 0;
  }));

let warned = false;
// The last list read from Supabase on this server, used when a later read fails (see below)
let lastGood = null;
const POSTS_PATH = 'posts?select=*&status=eq.published&order=date_published.desc,created_at.desc';
const readRows = () => dbRequest(POSTS_PATH, { fetchOptions: { next: { tags: [POSTS_TAG], revalidate: 3600 } } });

async function readPublished() {
  if (!dbConfigured()) return FILE_POSTS;
  try {
    // One quick retry: a single slow or dropped request shouldn't change what the page shows
    const rows = await readRows().catch(() => readRows());
    const posts = rows.length ? rows.map(fromRow) : FILE_POSTS;
    lastGood = posts;
    return posts;
  } catch (err) {
    if (!warned) console.error('[posts] could not read the articles from Supabase:', err.message);
    warned = true;
    // Never throw (November 4 2026): a page whose first render after a deploy or a cache refresh hit a database hiccup used to answer with a
    // 500, which visitors and Googlebot saw on service, city and article pages. Now it falls back to the last list this server read, else the
    // files (the starting copy, which every article in the table also comes from), and the hourly refresh brings the table's copy back.
    return lastGood || FILE_POSTS;
  }
}

// ---------- scheduled articles ----------
// (owner, October 30 2026) An article whose date is later than the day it was added is scheduled: it stays out of every list, the sitemap, the
// AI files and its own page (404) until 8:00 AM Pacific on its date (PUBLISH_HOUR), then appears with no deploy. An article added on or after
// its own date shows at once, so publishing today's article in the dashboard is never held back. Without a table row (the file fallback) the
// date and hour alone decide. No database change: it uses date_published and created_at. The daily cron (vercel.json, /api/posts/scheduled/)
// refreshes the cached pages at that hour, so a scheduled article appears on time instead of with the next hourly refresh.
export const PUBLISH_HOUR = 8;
// An article that goes live at another hour (Pacific), by slug (owner, October 30 2026: the roof leak guide at 9 AM on November 9). Kept here, not
// in the table, so no database change; add a matching daily cron in vercel.json for a new hour so the cache refreshes at it.
export const PUBLISH_HOURS = { 'how-to-find-a-roof-leak': 9 };
const hourOf = (post) => PUBLISH_HOURS[post?.slug] ?? PUBLISH_HOUR;
const PACIFIC = 'America/Los_Angeles';
const pacificDay = (when) => new Date(when).toLocaleDateString('en-CA', { timeZone: PACIFIC }); // YYYY-MM-DD
// The moment an article dated `day` (YYYY-MM-DD) goes live: `hour` (PUBLISH_HOUR by default) in Pacific time, daylight saving included
export function publishTime(day, hour = PUBLISH_HOUR) {
  const [y, m, d] = day.split('-').map(Number);
  const guess = new Date(Date.UTC(y, m - 1, d, hour + 8));
  const offset = Number(guess.toLocaleString('en-US', { timeZone: PACIFIC, timeZoneName: 'shortOffset' }).match(/GMT([+-]\d+)/)?.[1] ?? -8);
  return new Date(Date.UTC(y, m - 1, d, hour - offset));
}
export const isScheduled = (post) => Boolean(post?.datePublished) && (!post.createdAt || pacificDay(post.createdAt) < post.datePublished);
export const isLive = (post, now = Date.now()) => !isScheduled(post) || now >= publishTime(post.datePublished, hourOf(post)).getTime();

// Every published article that is live, newest first (an article marked noindex is included: it is listed on the blog index but kept out of search)
// Articles hidden from the site for now, whatever the table says (owner, November 2 2026: metal roofing is hidden, so its comparison article is
// too). They stay in the table and the dashboard; their address redirects (TEMPORARY_REDIRECTS in data/redirects.js). Remove a slug to bring it back.
// Plus every article in RETIRED_POSTS (December 9 2026: no clicks in 30 days, or cannibalization), which redirect for good.
export const HIDDEN_POSTS = new Set(['metal-roof-vs-shingles', ...Object.keys(RETIRED_POSTS)]);
// Links to a retired article go straight to the page that replaced it, instead of through a redirect (December 21 2026: 19 retired addresses were
// still linked from the article text). Done as the articles are read, so the copies in Supabase need no edit; the dashboard shows the text as
// written. A link that would now point at the article it is in becomes plain words.
const POST_LINK = /\[([^\]]+)\]\(\/blog\/([a-z0-9-]+)\/(?:#[^)]*)?\)/g;
const mapText = (value, fn) => {
  if (typeof value === 'string') return fn(value);
  if (Array.isArray(value)) return value.map((v) => mapText(v, fn));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, mapText(v, fn)]));
  return value;
};
const freshLinks = (post) =>
  mapText(post, (text) =>
    text.replace(POST_LINK, (link, words, slug) => {
      const to = RETIRED_POSTS[slug];
      if (!to) return link;
      return to === `/blog/${post.slug}/` ? words : `[${words}](${to})`;
    })
  );
export const getBlogPosts = cache(async () => (await readPublished()).filter((p) => isLive(p) && !HIDDEN_POSTS.has(p.slug)).map(freshLinks));
// The ones search engines and AI assistants should know about
export const getPublishedPosts = async () => (await getBlogPosts()).filter((p) => !p.noindex);
export const getPost = async (slug) => (await getBlogPosts()).find((p) => p.slug === slug);
// The newest article with a picture (else the newest): its thumbnail sits beside the blog index's hero heading
export async function getLatestPost() {
  const posts = [...(await getPublishedPosts())].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  return posts.find((p) => p.image) || posts[0];
}

// ---------- what the dashboard does (never cached) ----------

const NO_CACHE = { cache: 'no-store' };
const enc = encodeURIComponent;

export async function adminListPosts() {
  const rows = await dbRequest('posts?select=slug,title,status,date_published,date_modified,home_slot,image,card_image,noindex,updated_at,created_at&order=date_published.desc,created_at.desc', { fetchOptions: NO_CACHE });
  return rows.map((r) => ({
    slug: r.slug,
    title: r.title,
    status: r.status,
    datePublished: r.date_published,
    dateModified: r.date_modified,
    homeSlot: r.home_slot,
    hasImage: Boolean(r.image || r.card_image),
    noindex: r.noindex,
    updatedAt: r.updated_at,
    // A published article waiting for its date (isLive): when it goes live, shown as "Scheduled" in the list
    scheduledFor: r.status === 'published' && !isLive({ slug: r.slug, datePublished: r.date_published, createdAt: r.created_at }) ? publishTime(r.date_published, hourOf(r)).toISOString() : null,
  }));
}

export async function adminGetPost(slug) {
  const rows = await dbRequest(`posts?select=*&slug=eq.${enc(slug)}&limit=1`, { fetchOptions: NO_CACHE });
  return rows[0] ? fromRow(rows[0]) : null;
}

// Gives the spot to this article: whoever held it loses it (each spot holds one article)
async function freeHomeSlot(slot, exceptSlug) {
  if (!slot) return;
  await dbRequest(`posts?home_slot=eq.${Number(slot)}&slug=neq.${enc(exceptSlug)}`, { method: 'PATCH', body: { home_slot: null }, prefer: 'return=minimal', fetchOptions: NO_CACHE });
}

// Create ({ create: true }: fails when the address is taken) or update an article. An article's address never changes after it is created.
export async function adminSavePost(post, { create = false } = {}) {
  await freeHomeSlot(post.homeSlot, post.slug);
  const row = toRow(post);
  if (create) {
    try {
      await dbRequest('posts', { method: 'POST', body: row, prefer: 'return=minimal', fetchOptions: NO_CACHE });
    } catch (err) {
      if (/Supabase 409/.test(err.message)) throw new Error('An article with this address (slug) already exists.');
      throw err;
    }
    return;
  }
  const { slug, ...changes } = row;
  const done = await dbRequest(`posts?slug=eq.${enc(slug)}`, { method: 'PATCH', body: changes, prefer: 'return=representation', fetchOptions: NO_CACHE });
  if (!done?.length) throw new Error('That article no longer exists.');
}

// Deleting also remembers the slug (when the article is one of the file articles), so the automatic adding above never brings it back
export async function adminDeletePost(slug) {
  await dbRequest(`posts?slug=eq.${enc(slug)}`, { method: 'DELETE', prefer: 'return=minimal', fetchOptions: NO_CACHE });
  if (!FILE_POSTS.some((p) => p.slug === slug)) return;
  const rows = await dbRequest(`site_content?key=eq.${DELETED_POSTS_KEY}&select=value`, { fetchOptions: NO_CACHE }).catch(() => []);
  const list = new Set(Array.isArray(rows?.[0]?.value) ? rows[0].value : []);
  list.add(slug);
  await dbRequest('site_content?on_conflict=key', {
    method: 'POST',
    body: [{ key: DELETED_POSTS_KEY, value: [...list], updated_at: new Date().toISOString() }],
    prefer: 'resolution=merge-duplicates,return=minimal',
    fetchOptions: NO_CACHE,
  }).catch((err) => console.error('[posts] could not remember the deleted article:', err.message));
}

export async function adminSetHomeSlot(slug, slot) {
  await freeHomeSlot(slot, slug);
  await dbRequest(`posts?slug=eq.${enc(slug)}`, { method: 'PATCH', body: { home_slot: slot || null }, prefer: 'return=minimal', fetchOptions: NO_CACHE });
}

export async function adminSetStatus(slug, status) {
  await dbRequest(`posts?slug=eq.${enc(slug)}`, { method: 'PATCH', body: { status: status === 'published' ? 'published' : 'draft' }, prefer: 'return=minimal', fetchOptions: NO_CACHE });
}

// Copies the articles in data/blog/posts.js into the table, as published. An article that is already in the table is left alone, so this
// can never overwrite an edit. Keeps their newest-first order. Returns how many were added and how many were already there.
export async function adminImportFilePosts() {
  const base = Date.now();
  const rows = FILE_POSTS.map((p, i) => ({ ...toRow({ ...p, status: 'published' }), created_at: new Date(base - i * 1000).toISOString() }));
  const added = await dbRequest('posts?on_conflict=slug', { method: 'POST', body: rows, prefer: 'resolution=ignore-duplicates,return=representation', fetchOptions: NO_CACHE });
  return { added: added?.length || 0, alreadyThere: rows.length - (added?.length || 0) };
}

// Copies only the pictures (image, image description, hero image) of the articles in data/blog/posts.js into the table, for articles that are already there.
// Nothing else about an article changes. Returns how many articles' pictures changed.
export async function adminSyncFileImages() {
  const rows = await dbRequest('posts?select=slug,image,image_alt,hero_image', { fetchOptions: NO_CACHE });
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  let changed = 0;
  for (const p of FILE_POSTS) {
    const row = bySlug.get(p.slug);
    if (!row) continue;
    const want = { image: orNull(p.image), image_alt: orNull(p.imageAlt), hero_image: orNull(p.heroImage) };
    if (row.image === want.image && row.image_alt === want.image_alt && (row.hero_image || null) === want.hero_image) continue;
    await dbRequest(`posts?slug=eq.${enc(p.slug)}`, { method: 'PATCH', body: want, prefer: 'return=minimal', fetchOptions: NO_CACHE });
    changed++;
  }
  return { changed };
}

// File revisions: an article in data/blog/posts.js can carry `revision: <number>`. When that number is higher than the one recorded in the
// site_content row FILE_REVISIONS_KEY, its text in the table is replaced by the file's, once (title, keyword, topics, meta title and
// description, date modified, excerpt, intro, sections, FAQs, closing, related pages); its status, pictures, home spot, author and noindex
// stay as they are. This is the only way the files overwrite the table, and only for an article whose revision was raised on purpose (so
// dashboard edits to every other article are safe). Run by app/api/posts/sync/route.js, which then refreshes the "posts" cache.
const FILE_REVISIONS_KEY = 'post_file_revisions';
export async function applyFileRevisions() {
  const rows = await dbRequest(`site_content?key=eq.${FILE_REVISIONS_KEY}&select=value`, { fetchOptions: NO_CACHE }).catch(() => []);
  const done = rows?.[0]?.value && typeof rows[0].value === 'object' ? { ...rows[0].value } : {};
  const updated = [];
  for (const p of FILE_POSTS) {
    if (!p.revision || (done[p.slug] || 0) >= p.revision) continue;
    const row = toRow(p);
    // `revisionImage: true` on the article also copies its picture and alt text (a new thumbnail from the owner); otherwise pictures are left alone
    const fields = ['title', 'keyword', 'topics', 'meta_title', 'meta_description', 'date_modified', 'excerpt', 'intro', 'sections', 'faqs', 'closing', 'related', ...(p.revisionImage ? ['image', 'image_alt'] : [])];
    const body = Object.fromEntries(fields.map((k) => [k, row[k]]));
    const res = await dbRequest(`posts?slug=eq.${enc(p.slug)}`, { method: 'PATCH', body, prefer: 'return=representation', fetchOptions: NO_CACHE });
    if (res?.length) updated.push(p.slug);
    done[p.slug] = p.revision; // recorded even when the article isn't in the table (it is then added from the file as it is)
  }
  if (updated.length || Object.keys(done).length) {
    await dbRequest('site_content?on_conflict=key', { method: 'POST', body: [{ key: FILE_REVISIONS_KEY, value: done, updated_at: new Date().toISOString() }], prefer: 'resolution=merge-duplicates,return=minimal', fetchOptions: NO_CACHE });
  }
  return { updated };
}

// For the setup check: is the table there, and how many articles does it hold? (a count only)
export async function postsTableStatus() {
  if (!dbConfigured()) return 'not configured';
  try {
    const rows = await dbRequest('posts?select=slug,status', { fetchOptions: NO_CACHE });
    return `ok: ${rows.length} articles, ${rows.filter((r) => r.status === 'published').length} published`;
  } catch (err) {
    return /42P01|does not exist|PGRST205/.test(err.message) ? 'table missing: run scripts/supabase-posts.sql' : `error: ${err.message.slice(0, 120)}`;
  }
}
