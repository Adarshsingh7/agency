// Saves the agent's post files to the site as DRAFTS (never published) and
// records coverage in state.json so the next run rotates to other areas.
//
//   SITE_URL=https://sppeedy.com ADMIN_PASSWORD=... \
//   node automation/blogs/publish-drafts.mjs automation/blogs/out
//
// Each *.json in the folder is a post: the PostInput fields from
// lib/post-types.ts plus { "areaId": "uk", "topicId": "seo" }.
import { readFileSync, writeFileSync, appendFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const dir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.argv[2] ?? join(dir, 'out'));
// Local runs: fall back to the repo's .env.local for ADMIN_PASSWORD.
try {
  for (const line of readFileSync(join(dir, '../../.env.local'), 'utf8').split(/\r?\n/)) {
    const m = /^\s*(ADMIN_PASSWORD|LIVE_ADMIN_PASSWORD|PEXELS_API_KEY|SHEET_WEBHOOK_URL|SHEET_WEBHOOK_SECRET)\s*=\s*"?([^"]*)"?\s*$/.exec(line);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
} catch {}
const site = (process.env.SITE_URL || 'https://sppeedy.com').replace(/\/$/, '');
// Live site uses its own password; a localhost target uses the local one.
const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)/.test(site);
const password = isLocal ? process.env.ADMIN_PASSWORD : process.env.LIVE_ADMIN_PASSWORD || process.env.ADMIN_PASSWORD;
if (!password) throw new Error('ADMIN_PASSWORD is not set.');

const TOPICS = ['smm', 'seo', 'video', 'dev'];
const areas = new Set([...JSON.parse(readFileSync(join(dir, 'areas.json'), 'utf8')).areas.map((a) => a.id), 'global']);
const statePath = join(dir, 'state.json');
const state = JSON.parse(readFileSync(statePath, 'utf8'));
state.keywords ??= [];
state.posts ??= 0;
const norm = (k) => new Set(String(k).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 2));
const similar = (a, b) => { const A = norm(a), B = norm(b); if (!A.size || !B.size) return false; let n = 0; for (const w of A) if (B.has(w)) n++; return n / (A.size + B.size - n) >= 0.75; };
const allSlugs = () => Object.values(state.areas).flatMap((a) => a.slugs ?? []);

const login = await fetch(`${site}/api/admin/session`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ password }),
});
if (!login.ok) throw new Error(`Admin login failed (${login.status}).`);
const cookie = login.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');

// Published authors on the site (needs the updated /api/admin/authors GET).
let authors = [];
const ar = await fetch(`${site}/api/admin/authors`, { headers: { cookie } });
if (ar.ok) authors = (await ar.json()).authors ?? [];
else console.warn(`Could not load authors (HTTP ${ar.status}); drafts will have no author. Deploy the site update first.`);
state.authors ??= {};
const HINTS = {
  seo: ['seo', 'search', 'content', 'growth'],
  dev: ['develop', 'engineer', 'software', 'web', 'code', 'tech'],
  smm: ['social', 'marketing', 'growth', 'content', 'brand'],
  video: ['video', 'edit', 'creative', 'design', 'motion'],
};
function pickAuthor(topicId) {
  if (!authors.length) return null;
  const score = (a) => {
    const hay = `${a.jobTitle} ${(a.expertise || []).join(' ')}`.toLowerCase();
    return HINTS[topicId].reduce((n, h) => n + (hay.includes(h) ? 1 : 0), 0);
  };
  // Best topical match; ties go to whoever has the fewest automated posts.
  return [...authors].sort(
    (a, b) => score(b) - score(a) || (state.authors[a.id] ?? 0) - (state.authors[b.id] ?? 0)
  )[0];
}

// Cover image: free Pexels search (needs PEXELS_API_KEY). Credit goes into the log.
async function findCover(query) {
  if (!process.env.PEXELS_API_KEY || !query) return null;
  try {
    const r = await fetch(
      `https://api.pexels.com/v1/search?per_page=5&orientation=landscape&query=${encodeURIComponent(query)}`,
      { headers: { Authorization: process.env.PEXELS_API_KEY } }
    );
    const photo = (await r.json()).photos?.[0];
    if (!photo) return null;
    return { url: photo.src.large2x ?? photo.src.large, credit: `Photo by ${photo.photographer} on Pexels (${photo.url})` };
  } catch {
    return null;
  }
}
// Planned publish dates: day after tomorrow, 4 hours apart. Drafts only carry the date;
// nothing goes live until you set the status to Published in the dashboard.
const baseSlot = new Date();
baseSlot.setUTCDate(baseSlot.getUTCDate() + 2);
baseSlot.setUTCHours(4, 0, 0, 0);
let slotIndex = 0;

const files = readdirSync(outDir).filter((f) => f.endsWith('.json')).sort();
if (!files.length) throw new Error(`No post files found in ${outDir}.`);

const problems = [];
const logRows = [];
const runAt = new Date().toISOString();
const words = (md) => (md || '').split(/\s+/).filter(Boolean).length;
const logRow = (post, extra) => ({
  runAt,
  area: post.areaId ?? '',
  topic: post.topicId ?? '',
  primaryKeyword: post.keywords?.[0] ?? '',
  secondaryKeywords: (post.keywords ?? []).slice(1).join(', '),
  title: post.title ?? '',
  slug: post.slug ?? '',
  seoTitle: post.seoTitle ?? '',
  metaDescription: post.seoDescription ?? '',
  words: words(post.bodyMd),
  faqs: post.faqs?.length ?? 0,
  sources: post.sources?.length ?? 0,
  qaNotes: post.qaNotes ?? '',
  postId: '',
  author: '',
  coverImage: '',
  imageCredit: '',
  plannedPublishDate: '',
  dashboardUrl: '',
  liveUrlWhenPublished: post.slug ? `${site}/blogs/${post.slug}` : '',
  status: '',
  error: '',
  ...extra,
});
let saved = 0;
for (const file of files) {
  const post = JSON.parse(readFileSync(join(outDir, file), 'utf8'));
  const { areaId, topicId, ...input } = post;

  // Hard guards, independent of what the agent decided.
  const errs = [];
  if (!areas.has(areaId)) errs.push(`unknown areaId "${areaId}"`);
  if (!TOPICS.includes(topicId)) errs.push(`unknown topicId "${topicId}"`);
  if (!input.title || !input.bodyMd) errs.push('title/bodyMd missing');
  if ((input.seoTitle || '').length > 60) errs.push('seoTitle over 60 chars');
  const d = (input.seoDescription || '').length;
  if (d < 120 || d > 160) errs.push(`seoDescription ${d} chars (want 120-160)`);
  if (!input.coverImageAlt) errs.push('coverImageAlt missing');
  if (!(input.faqs?.length >= 3)) errs.push('need at least 3 faqs');
  const pk = input.keywords?.[0] ?? '';
  if (!pk) errs.push('no primary keyword');
  else if (state.keywords.some((k) => similar(k, pk))) errs.push(`primary keyword "${pk}" already used`);
  if (allSlugs().includes(input.slug)) errs.push('slug already written before');
  if (errs.length) {
    problems.push(`${file}: ${errs.join('; ')}`);
    logRows.push(logRow(post, { status: 'NOT SAVED', error: errs.join('; ') }));
    continue;
  }

  const author = pickAuthor(topicId);
  const cover = input.coverImageUrl ? { url: input.coverImageUrl, credit: '' } : await findCover(post.imageQuery || input.coverImageAlt);
  const plannedDate = new Date(baseSlot.getTime() + slotIndex++ * 4 * 3600 * 1000).toISOString();
  const res = await fetch(`${site}/api/admin/posts`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie },
    // Force draft + no publish date, whatever the agent wrote.
    body: JSON.stringify({ ...input, authorId: author?.id ?? input.authorId ?? null, coverImageUrl: cover?.url ?? '', publishedAt: plannedDate, topics: input.topics?.length ? input.topics : [topicId], status: 'draft', featured: false, important: false }),
  });
  if (!res.ok) {
    const msg = `HTTP ${res.status} ${(await res.text()).slice(0, 200)}`;
    problems.push(`${file}: ${msg}`);
    logRows.push(logRow(post, { author: author?.name ?? '', status: 'FAILED', error: msg }));
    continue;
  }
  const created = (await res.json().catch(() => ({}))).post;
  logRows.push(
    logRow(post, {
      postId: created?.id ?? '',
      author: author?.name ?? '',
      dashboardUrl: created?.id ? `${site}/dashboard/${created.id}` : '',
      status: cover ? 'draft saved' : 'draft saved - IMAGE MISSING',
      coverImage: cover?.url ?? '',
      imageCredit: cover?.credit ?? '',
      plannedPublishDate: plannedDate,
    })
  );
  saved++;
  if (!cover) problems.push(`${file}: no cover image (set PEXELS_API_KEY or coverImageUrl)`);
  if (author) state.authors[author.id] = (state.authors[author.id] ?? 0) + 1;
  console.log(`draft saved: ${input.slug} (${areaId}/${topicId}) author: ${author?.name ?? 'none'}`);

  const s = (state.areas[areaId] ??= { count: 0, last: null, topics: {}, slugs: [] });
  s.count++;
  s.last = new Date().toISOString().slice(0, 10);
  s.topics[topicId] = (s.topics[topicId] ?? 0) + 1;
  s.slugs.push(input.slug);
  state.keywords.push(pk);
  state.posts++;
}

state.runs.push({ date: new Date().toISOString(), saved, failed: problems.length });
state.runs = state.runs.slice(-50);
writeFileSync(statePath, JSON.stringify(state, null, 2) + '\n');

// ---- Log every run: local CSV always, Google Sheet when a webhook is set ----
const COLS = Object.keys(logRow({}, {}));
const csv = (v) => `"${String(v ?? '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
const csvPath = join(dir, 'log.csv');
if (!existsSync(csvPath)) writeFileSync(csvPath, COLS.map(csv).join(',') + '\n');
appendFileSync(csvPath, logRows.map((r) => COLS.map((c) => csv(r[c])).join(',')).join('\n') + '\n');
if (process.env.SHEET_WEBHOOK_URL) {
  try {
    const r = await fetch(process.env.SHEET_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'text/plain' },
      body: JSON.stringify({ secret: process.env.SHEET_WEBHOOK_SECRET ?? '', columns: COLS, rows: logRows.map((r) => COLS.map((c) => r[c])) }),
    });
    console.log(`Sheet log: HTTP ${r.status}`);
  } catch (e) {
    console.error('Sheet log failed:', e.message);
  }
} else {
  console.warn('SHEET_WEBHOOK_URL not set; logged to automation/blogs/log.csv only.');
}

if (problems.length) {
  console.error('Problems:\n' + problems.join('\n'));
  process.exitCode = 1;
}
