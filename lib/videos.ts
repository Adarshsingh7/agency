import 'server-only';
import { query } from '@/lib/db';
import { isVerified, type VideoRequest } from '@/lib/video-types';

interface Row {
  id: number;
  title: string;
  script: string;
  language: string;
  voice: string;
  audio_url: string;
  status: string;
  score: number | null;
  notes: string;
  video_url: string;
  views: number | null;
  watch_seconds: number | null;
  created_at: string | Date;
}

const toVideo = (r: Row): VideoRequest => ({
  id: r.id,
  title: r.title,
  script: r.script,
  language: r.language,
  voice: r.voice,
  audioUrl: r.audio_url,
  status: r.status === 'done' ? 'done' : 'pending',
  score: r.score,
  claudeVerified: isVerified(r.score),
  notes: r.notes,
  videoUrl: r.video_url,
  views: r.views,
  watchSeconds: r.watch_seconds,
  createdAt: new Date(r.created_at).toISOString(),
});

type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const badUrl = (v: string) => v !== '' && !/^https:\/\/\S+$/.test(v);

export interface NewVideo {
  title: string;
  script: string;
  language: string;
  voice: string;
  audioUrl: string;
}

export function parseNewVideo(body: unknown): Parsed<NewVideo> {
  const b = (body ?? {}) as Record<string, unknown>;
  const value = {
    title: text(b.title),
    script: text(b.script),
    language: text(b.language),
    voice: text(b.voice),
    audioUrl: text(b.audioUrl),
  };
  if (!value.title || !value.script || !value.language) {
    return { ok: false, error: 'Title, script and language are required.' };
  }
  if (!value.voice && !value.audioUrl) {
    return { ok: false, error: 'Name a voice or add an audio file.' };
  }
  if (badUrl(value.audioUrl)) return { ok: false, error: 'The audio link must start with https://' };
  return { ok: true, value };
}

/** Only the fields present in the body are changed. */
export function parseVideoResult(body: unknown): Parsed<Array<[string, unknown]>> {
  const b = (body ?? {}) as Record<string, unknown>;
  const changes: Array<[string, unknown]> = [];

  const numbers = [
    ['score', 'score', 10],
    ['views', 'views', 2_000_000_000],
    ['watchSeconds', 'watch_seconds', 100_000],
  ] as const;
  for (const [key, column, max] of numbers) {
    if (!(key in b)) continue;
    const v = b[key];
    if (v !== null && (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > max)) {
      return { ok: false, error: `${key} must be a number from 0 to ${max}.` };
    }
    if (key === 'views' && v !== null && !Number.isInteger(v)) {
      return { ok: false, error: 'views must be a whole number.' };
    }
    changes.push([column, v]);
    // A scored video is no longer pending.
    if (key === 'score') changes.push(['status', v === null ? 'pending' : 'done']);
  }

  if ('notes' in b) changes.push(['notes', text(b.notes)]);
  if ('videoUrl' in b) {
    const url = text(b.videoUrl);
    if (badUrl(url)) return { ok: false, error: 'The video link must start with https://' };
    changes.push(['video_url', url]);
  }

  if (!changes.length) return { ok: false, error: 'Nothing to update.' };
  return { ok: true, value: changes };
}

export async function listVideos(status?: 'pending' | 'done'): Promise<VideoRequest[]> {
  const rows = await query<Row>(
    `SELECT * FROM video_requests ${status ? 'WHERE status = $1' : ''} ORDER BY created_at DESC`,
    status ? [status] : []
  );
  return rows.map(toVideo);
}

export async function createVideo(v: NewVideo): Promise<VideoRequest> {
  const [row] = await query<Row>(
    `INSERT INTO video_requests (title, script, language, voice, audio_url)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [v.title, v.script, v.language, v.voice, v.audioUrl]
  );
  return toVideo(row);
}

export async function updateVideo(
  id: number,
  changes: Array<[string, unknown]>
): Promise<VideoRequest | null> {
  // Column names come from parseVideoResult, never from the request.
  const set = changes.map(([column], i) => `${column} = $${i + 2}`).join(', ');
  const [row] = await query<Row>(
    `UPDATE video_requests SET ${set}, updated_at = NOW() WHERE id = $1 RETURNING *`,
    [id, ...changes.map(([, value]) => value)]
  );
  return row ? toVideo(row) : null;
}

export async function deleteVideo(id: number): Promise<boolean> {
  const rows = await query('DELETE FROM video_requests WHERE id = $1 RETURNING id', [id]);
  return rows.length > 0;
}
