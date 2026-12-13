import 'server-only';
import { query } from '@/lib/db';
import {
  REJECT_CATEGORIES,
  isLanguage,
  isVoice,
  type ReelDetail,
  type ReelJob,
  type ReelRef,
  type ReelSettings,
  type ReelStatus,
} from '@/lib/reel-types';

const MAX_REJECTIONS = 3;
const TIME_ZONE = 'Asia/Kolkata';

/** An error whose message is safe to show to the person using the dashboard. */
export class ReelError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

type Row = Record<string, any>;
type Body = Record<string, unknown>;

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
// Only files uploaded through the dashboard are accepted: the server and the
// social platforms fetch these links, so they must not point anywhere else.
const isUpload = (v: string) => /^https:\/\/res\.cloudinary\.com\/\S+$/.test(v);

/* ---- settings ---- */

const DEFAULTS: ReelSettings = {
  default_language: 'english',
  voice_english: 'Puck',
  voice_hindi: 'Kore',
  daily_limit: '4',
  youtube_privacy: 'public',
  brand_handle: '@sppeedy.official',
  brand_cta: 'Start a project at sppeedy.com',
  drive_folder_id: '',
  base_prompt: `You make short vertical reels for SPPEEDY (https://sppeedy.com), a remote-first studio for SEO, social media, video editing and software development.

- Open with a hook that stops the scroll in the first 2 seconds. Rewrite a weak hook unless the script is locked.
- Never invent numbers, clients, results or testimonials that are not in the script.
- Keep the reel between 20 and 45 seconds.
- End with a clear call to action.`,
};

export async function getReelSettings(): Promise<ReelSettings> {
  const rows = await query<Row>('SELECT key, value FROM reel_settings');
  return { ...DEFAULTS, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) };
}

export async function saveReelSettings(body: Body): Promise<ReelSettings> {
  const patch: Record<string, string> = {};
  for (const key of Object.keys(DEFAULTS)) if (key in body) patch[key] = text(body[key]);
  if (patch.default_language && !isLanguage(patch.default_language)) throw new ReelError('Unknown language.');
  if (patch.voice_english && !isVoice('english', patch.voice_english)) throw new ReelError('Unknown voice.');
  if (patch.voice_hindi && !isVoice('hindi', patch.voice_hindi)) throw new ReelError('Unknown voice.');
  if ('daily_limit' in patch && !/^\d{1,3}$/.test(patch.daily_limit)) throw new ReelError('Daily limit must be a whole number.');
  if (patch.youtube_privacy && !['public', 'unlisted', 'private'].includes(patch.youtube_privacy)) {
    throw new ReelError('Unknown YouTube visibility.');
  }
  for (const [key, value] of Object.entries(patch)) {
    await query(
      'INSERT INTO reel_settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value',
      [key, value]
    );
  }
  return getReelSettings();
}

/* ---- reading ---- */

const toJob = (r: Row): ReelJob => ({
  id: r.id,
  title: r.title,
  script: r.script,
  addonPrompt: r.addon_prompt,
  language: r.language,
  voice: r.voice,
  lockScript: r.lock_script,
  refs: JSON.parse(r.refs),
  status: r.status,
  version: r.version,
  error: r.error,
  views: r.views,
  watchSeconds: r.watch_seconds,
  createdAt: new Date(r.created_at).toISOString(),
  score: r.score ?? null,
  coverUrl: r.cover_url ?? '',
});

const JOBS = `SELECT j.*, v.score, v.cover_url FROM reel_jobs j
  LEFT JOIN reel_versions v ON v.job_id = j.id AND v.n = j.version`;

export async function listReels(): Promise<ReelJob[]> {
  return (await query<Row>(`${JOBS} ORDER BY j.created_at DESC LIMIT 200`)).map(toJob);
}

async function getJob(id: number): Promise<ReelJob> {
  const [row] = await query<Row>(`${JOBS} WHERE j.id = $1`, [id]);
  if (!row) throw new ReelError('Reel not found.', 404);
  return toJob(row);
}

export async function getReel(id: number): Promise<ReelDetail> {
  const job = await getJob(id);
  // A publish cut off mid-way may or may not have gone out; never retry it silently.
  await query(
    `UPDATE reel_publications SET status = 'failed', error = 'Publishing did not finish. Check the account before retrying.'
     WHERE job_id = $1 AND status = 'publishing' AND created_at < NOW() - INTERVAL '10 minutes'`,
    [id]
  );
  const versions = await query<Row>('SELECT * FROM reel_versions WHERE job_id = $1 ORDER BY n DESC', [id]);
  const reviews = await query<Row>('SELECT * FROM reel_reviews WHERE job_id = $1 ORDER BY id DESC', [id]);
  const publications = await query<Row>('SELECT * FROM reel_publications WHERE job_id = $1 ORDER BY id DESC', [id]);
  return {
    ...job,
    versions: versions.map((v) => ({
      n: v.n,
      videoUrl: v.video_url,
      coverUrl: v.cover_url,
      caption: v.caption,
      storyboard: JSON.parse(v.storyboard),
      voice: v.voice,
      score: v.score,
      notes: v.notes,
      driveUrl: v.drive_url,
    })),
    reviews: reviews.map((r) => ({
      id: r.id,
      version: r.version,
      decision: r.decision,
      categories: JSON.parse(r.categories),
      reason: r.reason,
    })),
    publications: publications.map((p) => ({
      id: p.id,
      version: p.version,
      platform: p.platform,
      status: p.status,
      url: p.url,
      error: p.error,
    })),
  };
}

/* ---- operator ---- */

export async function createReel(body: Body): Promise<ReelJob> {
  const settings = await getReelSettings();
  const script = text(body.script);
  if (!script) throw new ReelError('Add a script.');
  const language = text(body.language) || settings.default_language;
  if (!isLanguage(language)) throw new ReelError('Unknown language.');
  const voice = text(body.voice);
  if (voice && !isVoice(language, voice)) throw new ReelError('Unknown voice.');
  const refs: ReelRef[] = (Array.isArray(body.refs) ? body.refs : []).map((raw) => {
    const r = (raw ?? {}) as Body;
    return { url: text(r.url), name: text(r.name), purpose: r.purpose === 'include' ? 'include' : 'style' };
  });
  if (refs.length > 6) throw new ReelError('At most 6 reference images.');
  if (refs.some((r) => !isUpload(r.url))) throw new ReelError('Reference images must be uploaded here.');

  const [row] = await query<Row>(
    `INSERT INTO reel_jobs (title, script, addon_prompt, language, voice, lock_script, refs)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
    [
      text(body.title) || script.split('\n')[0].slice(0, 70),
      script,
      text(body.addonPrompt),
      language,
      voice,
      body.lockScript === true,
      JSON.stringify(refs),
    ]
  );
  return getJob(row.id);
}

export async function deleteReel(id: number) {
  const rows = await query(
    `DELETE FROM reel_jobs WHERE id = $1 AND status = 'pending' AND version = 0 RETURNING id`,
    [id]
  );
  if (!rows.length) throw new ReelError('Only a new pending reel can be deleted.', 409);
}

async function setStatus(id: number, status: ReelStatus, from: ReelStatus[], error = '') {
  const rows = await query(
    `UPDATE reel_jobs SET status = $2, error = $3, claimed_by = NULL, lease_until = NULL, updated_at = NOW()
     WHERE id = $1 AND status = ANY($4) RETURNING id`,
    [id, status, error, from]
  );
  if (!rows.length) throw new ReelError('This reel cannot be changed that way now.', 409);
}

export async function approveReel(id: number) {
  const job = await getJob(id);
  await setStatus(id, 'approved', ['review']);
  await query(`INSERT INTO reel_reviews (job_id, version, decision) VALUES ($1, $2, 'approved')`, [id, job.version]);
}

export async function rejectReel(id: number, body: Body) {
  const job = await getJob(id);
  const reason = text(body.reason);
  if (!reason) throw new ReelError('Write the reason so Claude knows what to change.');
  const categories = (Array.isArray(body.categories) ? body.categories : []).filter((c) =>
    REJECT_CATEGORIES.includes(c as string)
  );
  const [published] = await query(
    `SELECT 1 AS x FROM reel_publications WHERE job_id = $1 AND version = $2 AND status <> 'failed'`,
    [id, job.version]
  );
  if (published) throw new ReelError('This version is already published or publishing.', 409);
  const [{ c }] = await query<Row>(
    `SELECT COUNT(*) AS c FROM reel_reviews WHERE job_id = $1 AND decision = 'rejected'`,
    [id]
  );
  // Every third discard needs a person to look before it is tried again.
  const status = (Number(c) + 1) % MAX_REJECTIONS === 0 ? 'needs_attention' : 'pending';
  await setStatus(id, status, ['review', 'approved']);
  await query(
    `INSERT INTO reel_reviews (job_id, version, decision, categories, reason) VALUES ($1, $2, 'rejected', $3, $4)`,
    [id, job.version, JSON.stringify(categories), reason]
  );
}

export const requeueReel = (id: number) => setStatus(id, 'pending', ['failed', 'needs_attention', 'processing']);

export async function saveMetrics(id: number, body: Body) {
  const num = (v: unknown) => {
    if (v === null || v === '') return null;
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0 || n > 2_000_000_000) throw new ReelError('Views and watch time must be positive numbers.');
    return n;
  };
  const views = num(body.views);
  await query('UPDATE reel_jobs SET views = $2, watch_seconds = $3, updated_at = NOW() WHERE id = $1', [
    id,
    views === null ? null : Math.round(views),
    num(body.watchSeconds),
  ]);
}

/* ---- worker (the local Claude) ---- */

/**
 * Hands the worker its next reel: unfinished work first, then the oldest pending
 * one. Each version counts once per day against the daily limit.
 */
export async function claimReel(worker: string) {
  const settings = await getReelSettings();
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date());
  const [resume] = await query<Row>(
    `SELECT id, version FROM reel_jobs WHERE status = 'processing' AND (claimed_by = $1 OR lease_until < NOW())
     ORDER BY created_at, id LIMIT 1`,
    [worker]
  );
  const [found] = resume
    ? [resume]
    : await query<Row>(`SELECT id, version FROM reel_jobs WHERE status = 'pending' ORDER BY created_at, id LIMIT 1`);
  if (!found) return { job: null, reason: 'No pending reels' };

  const next = found.version + 1;
  const [counted] = await query('SELECT 1 AS x FROM reel_starts WHERE day = $1 AND job_id = $2 AND version = $3', [
    day,
    found.id,
    next,
  ]);
  if (!counted) {
    const [{ c }] = await query<Row>('SELECT COUNT(*) AS c FROM reel_starts WHERE day = $1', [day]);
    if (Number(c) >= Number(settings.daily_limit)) {
      return { job: null, reason: `Daily limit of ${settings.daily_limit} reels reached` };
    }
  }
  const claimed = await query(
    `UPDATE reel_jobs SET status = 'processing', claimed_by = $2, lease_until = NOW() + INTERVAL '1 hour',
       error = '', updated_at = NOW()
     WHERE id = $1 AND (status = 'pending' OR (status = 'processing' AND (claimed_by = $2 OR lease_until < NOW())))
     RETURNING id`,
    [found.id, worker]
  );
  if (!claimed.length) return { job: null, reason: 'Another worker took that reel; run again' };
  await query('INSERT INTO reel_starts (day, job_id, version) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [
    day,
    found.id,
    next,
  ]);

  const detail = await getReel(found.id);
  const previous = detail.versions[0];
  return {
    job: {
      id: detail.id,
      version: next,
      title: detail.title,
      script: detail.script,
      addon_prompt: detail.addonPrompt,
      language: detail.language,
      voice: detail.voice || settings[`voice_${detail.language}`],
      lock_script: detail.lockScript,
    },
    refs: detail.refs,
    base_prompt: settings.base_prompt,
    brand: { handle: settings.brand_handle, cta: settings.brand_cta, site: 'sppeedy.com' },
    previous: previous ? { storyboard: previous.storyboard, caption: previous.caption } : null,
    feedback: detail.reviews.filter((r) => r.decision === 'rejected').reverse(),
    // So the worker can apply what worked (VIDEO_WORKFLOW.md, phase 4).
    past_results: (await listReels())
      .filter((r) => r.score !== null || r.views !== null)
      .slice(0, 10)
      .map((r) => ({ title: r.title, score: r.score, views: r.views, watch_seconds: r.watchSeconds })),
  };
}

export async function heartbeatReel(id: number) {
  await query(`UPDATE reel_jobs SET lease_until = NOW() + INTERVAL '1 hour' WHERE id = $1 AND status = 'processing'`, [id]);
}

export const failReel = (id: number, message: unknown) =>
  setStatus(id, 'failed', ['processing'], (text(message) || 'Worker failed').slice(0, 2000));

export async function submitReel(id: number, body: Body) {
  const job = await getJob(id);
  if (job.status !== 'processing') throw new ReelError(`Reel is ${job.status}, not processing.`, 409);
  const storyboard = (body.storyboard ?? {}) as Body;
  const caption = text(storyboard.caption);
  const videoUrl = text(body.videoUrl);
  const coverUrl = text(body.coverUrl);
  if (!caption) throw new ReelError('Caption is missing.');
  if (!isUpload(videoUrl) || (coverUrl && !isUpload(coverUrl))) throw new ReelError('Upload the video and cover first.');
  const review = (storyboard.review ?? {}) as Body;
  const score = typeof review.score === 'number' && review.score >= 0 && review.score <= 10 ? review.score : null;
  if (score === null) throw new ReelError('Rate the video from 0 to 10 in storyboard.review first.');

  const n = job.version + 1;
  await query(
    `INSERT INTO reel_versions (job_id, n, video_url, cover_url, caption, storyboard, voice, score, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     ON CONFLICT (job_id, n) DO UPDATE SET video_url = EXCLUDED.video_url, cover_url = EXCLUDED.cover_url,
       caption = EXCLUDED.caption, storyboard = EXCLUDED.storyboard, score = EXCLUDED.score, notes = EXCLUDED.notes`,
    [id, n, videoUrl, coverUrl, caption, JSON.stringify(storyboard), text(body.voice), score, text(review.notes)]
  );
  await query(
    `UPDATE reel_jobs SET status = 'review', version = $2, claimed_by = NULL, lease_until = NULL, updated_at = NOW()
     WHERE id = $1`,
    [id, n]
  );
  return n;
}
