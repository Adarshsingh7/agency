import 'server-only';
import { setTimeout as sleep } from 'node:timers/promises';
import { query } from '@/lib/db';
import { ReelError, getReel, getReelSettings } from '@/lib/reels';
import { PLATFORMS, type Platform } from '@/lib/reel-types';

const env = process.env;
const googleReady = () => !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.GOOGLE_REFRESH_TOKEN);

export const connections = () => ({
  drive: googleReady(),
  youtube: googleReady(),
  facebook: !!(env.META_PAGE_ID && env.META_PAGE_ACCESS_TOKEN),
  instagram: !!(env.META_IG_USER_ID && env.META_PAGE_ACCESS_TOKEN),
});

/* ---- Google: Drive and YouTube ---- */

async function call(url: string, options: RequestInit) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`${new URL(url).host} ${response.status}: ${(await response.text()).slice(0, 300)}`);
  return response;
}

async function accessToken(): Promise<string> {
  const response = await call('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      client_id: env.GOOGLE_CLIENT_ID!,
      client_secret: env.GOOGLE_CLIENT_SECRET!,
      refresh_token: env.GOOGLE_REFRESH_TOKEN!,
      grant_type: 'refresh_token',
    }),
  });
  return (await response.json()).access_token;
}

async function resumableUpload(endpoint: string, metadata: unknown, videoUrl: string) {
  const bytes = await (await call(videoUrl, {})).arrayBuffer();
  const token = await accessToken();
  const start = await call(endpoint, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json; charset=UTF-8',
      'x-upload-content-type': 'video/mp4',
      'x-upload-content-length': String(bytes.byteLength),
    },
    body: JSON.stringify(metadata),
  });
  const done = await call(start.headers.get('location')!, {
    method: 'PUT',
    headers: { 'content-type': 'video/mp4' },
    body: bytes,
  });
  return { token, result: (await done.json()) as { id: string } };
}

async function youtube(videoUrl: string, title: string, caption: string, privacy: string) {
  const { result } = await resumableUpload(
    'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',
    {
      snippet: {
        title: title.replace(/[<>]/g, '').slice(0, 100),
        description: caption.replace(/[<>]/g, '').slice(0, 5000),
        categoryId: '22',
      },
      status: { privacyStatus: privacy, selfDeclaredMadeForKids: false },
    },
    videoUrl
  );
  return `https://www.youtube.com/shorts/${result.id}`;
}

export async function copyToDrive(jobId: number) {
  if (!googleReady()) throw new ReelError('Google is not connected yet.', 503);
  const reel = await getReel(jobId);
  const version = reel.versions[0];
  if (!version) throw new ReelError('There is no video yet.', 409);
  const { drive_folder_id: folder } = await getReelSettings();
  const { token, result } = await resumableUpload(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true',
    { name: `reel-${jobId}-v${version.n}.mp4`, ...(folder ? { parents: [folder] } : {}) },
    version.videoUrl
  );
  await call(`https://www.googleapis.com/drive/v3/files/${result.id}/permissions?supportsAllDrives=true`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ role: 'reader', type: 'anyone' }),
  });
  await query('UPDATE reel_versions SET drive_url = $3 WHERE job_id = $1 AND n = $2', [
    jobId,
    version.n,
    `https://drive.google.com/file/d/${result.id}/view`,
  ]);
}

/* ---- Meta: Facebook and Instagram fetch the video from its public link ---- */

const graphVersion = () => env.META_GRAPH_VERSION || 'v24.0';
const metaAuth = () => ({ authorization: `OAuth ${env.META_PAGE_ACCESS_TOKEN}` });

async function graph(path: string, params: Record<string, string>, method = 'POST') {
  const url = new URL(`https://graph.facebook.com/${graphVersion()}/${path}`);
  const init: RequestInit = { method, headers: metaAuth() };
  if (method === 'GET') url.search = new URLSearchParams(params).toString();
  else init.body = new URLSearchParams(params);
  const body = await (await call(url.toString(), init)).json();
  if (body.error) throw new Error(`Meta: ${body.error.message}`);
  return body;
}

async function facebook(videoUrl: string, caption: string) {
  const page = env.META_PAGE_ID!;
  const start = await graph(`${page}/video_reels`, { upload_phase: 'start' });
  await call(start.upload_url, { method: 'POST', headers: { ...metaAuth(), file_url: videoUrl } });
  await graph(`${page}/video_reels`, {
    upload_phase: 'finish',
    video_id: start.video_id,
    video_state: 'PUBLISHED',
    description: caption,
  });
  return `https://www.facebook.com/reel/${start.video_id}`;
}

async function instagram(videoUrl: string, caption: string) {
  const user = env.META_IG_USER_ID!;
  const container = await graph(`${user}/media`, {
    media_type: 'REELS',
    video_url: videoUrl,
    caption: caption.slice(0, 2200),
  });
  for (let i = 0; ; i++) {
    const { status_code } = await graph(container.id, { fields: 'status_code' }, 'GET');
    if (status_code === 'FINISHED') break;
    if (status_code === 'ERROR') throw new Error('Meta could not process the video');
    if (i === 50) throw new Error('Meta is still processing. Check the account before retrying.');
    await sleep(5000);
  }
  const media = await graph(`${user}/media_publish`, { creation_id: container.id });
  const info = await graph(media.id, { fields: 'permalink' }, 'GET').catch(() => ({ permalink: '' }));
  return (info.permalink as string) || 'https://www.instagram.com/';
}

/** Records the publications and returns the slow upload work to run after the response. */
export async function startPublishing(jobId: number, platforms: unknown): Promise<() => Promise<void>> {
  const reel = await getReel(jobId);
  if (reel.status !== 'approved') throw new ReelError('Approve the video before publishing.', 409);
  const picked = PLATFORMS.filter((p) => Array.isArray(platforms) && platforms.includes(p));
  if (!picked.length) throw new ReelError('Pick at least one platform.');
  const ready = connections();
  const missing = picked.filter((p) => !ready[p]);
  if (missing.length) throw new ReelError(`Not connected yet: ${missing.join(', ')}.`, 503);

  const { videoUrl, caption, n } = reel.versions[0];
  const { youtube_privacy } = await getReelSettings();
  const run: Record<Platform, () => Promise<string>> = {
    youtube: () => youtube(videoUrl, reel.title, caption, youtube_privacy),
    facebook: () => facebook(videoUrl, caption),
    instagram: () => instagram(videoUrl, caption),
  };

  const tasks: Array<{ id: number; platform: Platform }> = [];
  for (const platform of picked) {
    if (reel.publications.some((p) => p.version === n && p.platform === platform && p.status !== 'failed')) continue;
    const [row] = await query<{ id: number }>(
      `INSERT INTO reel_publications (job_id, version, platform, status) VALUES ($1, $2, $3, 'publishing') RETURNING id`,
      [jobId, n, platform]
    );
    tasks.push({ id: row.id, platform });
  }

  return async () => {
    await Promise.all(
      tasks.map(async ({ id, platform }) => {
        try {
          const url = await run[platform]();
          await query(`UPDATE reel_publications SET status = 'published', url = $2 WHERE id = $1`, [id, url]);
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Publishing failed';
          await query(`UPDATE reel_publications SET status = 'failed', error = $2 WHERE id = $1`, [id, message]);
        }
      })
    );
  };
}
