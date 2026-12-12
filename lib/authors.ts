import 'server-only';
import { cache } from 'react';
import { query } from '@/lib/db';
import { slugify } from '@/lib/post-types';
import { optimizeImage } from '@/lib/cloudinary';
import {
  AUTHOR_ROLES,
  PHOTO_MAX_BYTES,
  PHOTO_UPLOAD_MAX_BYTES,
  compareAuthors,
  toArticleAuthor,
  type ArticleAuthor,
  type AuthorInput,
  type AuthorRecord,
  type AuthorRole,
} from '@/lib/author-types';

type Row = Record<string, unknown>;

const parseJson = <T,>(value: unknown, fallback: T): T => {
  try {
    return JSON.parse(String(value ?? '')) as T;
  } catch {
    return fallback;
  }
};

const iso = (value: unknown) => new Date(value as string | Date).toISOString();

/** Same query everywhere so the photo link always carries a cache-busting version. */
const SELECT_AUTHORS = `
  SELECT a.*, p.updated_at AS photo_updated_at
  FROM authors a
  LEFT JOIN author_photos p ON p.author_id = a.id`;

function toRecord(row: Row): AuthorRecord {
  const photoVersion = row.photo_updated_at
    ? new Date(row.photo_updated_at as string | Date).getTime()
    : 0;
  return {
    id: Number(row.id),
    slug: String(row.slug),
    name: String(row.name),
    jobTitle: String(row.job_title),
    role: (AUTHOR_ROLES as readonly string[]).includes(String(row.role))
      ? (String(row.role) as AuthorRole)
      : 'contributor',
    bio: String(row.bio),
    photoAlt: String(row.photo_alt),
    photoUrl: photoVersion ? `/author-photos/${row.id}?v=${photoVersion}` : '',
    links: parseJson<AuthorRecord['links']>(row.links, []),
    expertise: parseJson<string[]>(row.expertise, []),
    sortOrder: Number(row.sort_order),
    status: row.status === 'published' ? 'published' : 'draft',
    createdAt: iso(row.created_at),
    updatedAt: iso(row.updated_at),
  };
}

/* ------------------------------ validation ------------------------------ */

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';

/** Validates and normalises untrusted dashboard input. */
export function parseAuthorInput(
  raw: unknown
): { ok: true; value: AuthorInput } | { ok: false; error: string } {
  const b = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;

  const name = clean(b.name, 80);
  if (!name) return { ok: false, error: 'Name is required.' };

  const slug = slugify(clean(b.slug, 80) || name);
  if (!slug) return { ok: false, error: 'Slug is required.' };

  const role = (AUTHOR_ROLES as readonly string[]).includes(String(b.role))
    ? (String(b.role) as AuthorRole)
    : 'contributor';

  const links = (Array.isArray(b.links) ? b.links : [])
    .map((l) => {
      const o = (l ?? {}) as Record<string, unknown>;
      return { label: clean(o.label, 40), url: clean(o.url, 2000) };
    })
    .filter((l) => l.url);
  if (links.some((l) => !/^https?:\/\//i.test(l.url)))
    return { ok: false, error: 'Every profile link must start with http(s)://.' };
  if (links.some((l) => !l.label))
    return { ok: false, error: 'Give each profile link a label, e.g. LinkedIn.' };

  const sortOrder = Number.isFinite(Number(b.sortOrder))
    ? Math.max(-1000, Math.min(1000, Math.trunc(Number(b.sortOrder))))
    : 0;

  const status = b.status === 'published' ? 'published' : 'draft';
  if (status === 'published') {
    if (!clean(b.jobTitle, 120)) return { ok: false, error: 'Add a job title before publishing.' };
    if (clean(b.bio, 1500).length < 40)
      return { ok: false, error: 'Write a real bio (at least 40 characters) before publishing.' };
  }

  return {
    ok: true,
    value: {
      name,
      slug,
      jobTitle: clean(b.jobTitle, 120),
      role,
      bio: clean(b.bio, 1500),
      photoAlt: clean(b.photoAlt, 200),
      links: links.slice(0, 8),
      expertise: (Array.isArray(b.expertise) ? b.expertise : [])
        .map((x) => clean(x, 60))
        .filter(Boolean)
        .slice(0, 12),
      sortOrder,
      status,
    },
  };
}

/* --------------------------------- reads -------------------------------- */

export async function listAuthorsAdmin(): Promise<AuthorRecord[]> {
  const rows = await query<Row>(`${SELECT_AUTHORS} ORDER BY a.name`);
  return rows.map(toRecord).sort(compareAuthors);
}

export async function getAuthorById(id: number): Promise<AuthorRecord | null> {
  const rows = await query<Row>(`${SELECT_AUTHORS} WHERE a.id = $1`, [id]);
  return rows[0] ? toRecord(rows[0]) : null;
}

/** Number of posts that name each author, used by the dashboard list. */
export async function authorPostCounts(): Promise<Map<number, number>> {
  const rows = await query<Row>(
    `SELECT author_id, COUNT(*) AS n FROM posts WHERE author_id IS NOT NULL GROUP BY author_id`
  );
  return new Map(rows.map((r) => [Number(r.author_id), Number(r.n)]));
}

/** Published authors in display order. Never throws: the site must keep working. */
export const getPublishedAuthors = cache(async (): Promise<AuthorRecord[]> => {
  try {
    const rows = await query<Row>(`${SELECT_AUTHORS} WHERE a.status = 'published'`);
    return rows.map(toRecord).sort(compareAuthors);
  } catch (error) {
    console.error('[authors] could not read authors from the database:', error);
    return [];
  }
});

export const getPublishedAuthorBySlug = cache(async (slug: string) => {
  const all = await getPublishedAuthors();
  return all.find((a) => a.slug === slug) ?? null;
});

export const getPublishedArticleAuthors = cache(
  async (): Promise<Map<number, ArticleAuthor>> =>
    new Map((await getPublishedAuthors()).map((a) => [a.id, toArticleAuthor(a)]))
);

/* --------------------------------- writes ------------------------------- */

export async function authorSlugTaken(slug: string, exceptId?: number) {
  const rows = await query<Row>('SELECT id FROM authors WHERE slug = $1', [slug]);
  return rows.some((r) => Number(r.id) !== exceptId);
}

export async function saveAuthor(
  input: AuthorInput,
  id?: number
): Promise<{ author: AuthorRecord; previousSlug?: string }> {
  const values = [
    input.slug,
    input.name,
    input.jobTitle,
    input.role,
    input.bio,
    input.photoAlt,
    JSON.stringify(input.links),
    JSON.stringify(input.expertise),
    input.sortOrder,
    input.status,
  ];

  if (id === undefined) {
    const rows = await query<Row>(
      `INSERT INTO authors (slug, name, job_title, role, bio, photo_alt, links, expertise, sort_order, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING id`,
      values
    );
    const created = await getAuthorById(Number(rows[0].id));
    return { author: created! };
  }

  const previous = await getAuthorById(id);
  if (!previous) throw new Error('Author not found.');
  await query(
    `UPDATE authors SET slug=$1, name=$2, job_title=$3, role=$4, bio=$5, photo_alt=$6, links=$7,
       expertise=$8, sort_order=$9, status=$10, updated_at=NOW()
     WHERE id=$11`,
    [...values, id]
  );
  return { author: (await getAuthorById(id))!, previousSlug: previous.slug };
}

/** Refuses to delete an author that posts still name, so no post loses its byline. */
export async function deleteAuthor(
  id: number
): Promise<{ ok: true; slug: string } | { ok: false; reason: 'in-use' | 'missing'; count?: number }> {
  const used = await query<Row>('SELECT COUNT(*) AS n FROM posts WHERE author_id = $1', [id]);
  const count = Number(used[0]?.n ?? 0);
  if (count > 0) return { ok: false, reason: 'in-use', count };
  const rows = await query<Row>('DELETE FROM authors WHERE id = $1 RETURNING slug', [id]);
  return rows[0] ? { ok: true, slug: String(rows[0].slug) } : { ok: false, reason: 'missing' };
}

/* --------------------------------- photos ------------------------------- */

/** Reads the real file type from the first bytes. The browser's label is never trusted. */
export function detectImageType(bytes: Uint8Array): 'image/jpeg' | 'image/png' | 'image/webp' | null {
  if (bytes.length > 12) {
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47)
      return 'image/png';
    const tag = (from: number) => String.fromCharCode(...bytes.slice(from, from + 4));
    if (tag(0) === 'RIFF' && tag(8) === 'WEBP') return 'image/webp';
  }
  return null;
}

export async function savePhoto(id: number, bytes: Uint8Array) {
  if (bytes.length === 0) throw new Error('The file is empty.');
  if (bytes.length > PHOTO_UPLOAD_MAX_BYTES)
    throw new Error(`The photo must be smaller than ${PHOTO_UPLOAD_MAX_BYTES / 1_000_000} MB.`);
  if (!detectImageType(bytes)) throw new Error('Upload a JPG, PNG or WebP image.');

  // If Cloudinary is unavailable, a photo that is already small enough is stored as it is.
  const optimized = await optimizeImage(bytes, 800).catch((error) => {
    console.error('[authors] photo optimization failed', error);
    return null;
  });
  const stored = optimized && optimized.length < bytes.length ? optimized : bytes;
  const type = detectImageType(stored);
  if (!type || stored.length > PHOTO_MAX_BYTES)
    throw new Error(
      `Could not optimize the photo. Upload one under ${Math.round(PHOTO_MAX_BYTES / 1000)} KB.`
    );
  await query(
    `INSERT INTO author_photos (author_id, content_type, data_base64, updated_at)
     VALUES ($1, $2, $3, NOW())
     ON CONFLICT (author_id) DO UPDATE
       SET content_type = EXCLUDED.content_type, data_base64 = EXCLUDED.data_base64, updated_at = NOW()`,
    [id, type, Buffer.from(stored).toString('base64')]
  );
  await query('UPDATE authors SET updated_at = NOW() WHERE id = $1', [id]);
}

export async function deletePhoto(id: number) {
  await query('DELETE FROM author_photos WHERE author_id = $1', [id]);
  await query('UPDATE authors SET updated_at = NOW() WHERE id = $1', [id]);
}

/** Photos are public only once their author is published. */
export async function getPublicPhoto(id: number) {
  const rows = await query<Row>(
    `SELECT p.content_type, p.data_base64
     FROM author_photos p JOIN authors a ON a.id = p.author_id
     WHERE p.author_id = $1 AND a.status = 'published'`,
    [id]
  );
  if (!rows[0]) return null;
  return {
    contentType: String(rows[0].content_type),
    bytes: Buffer.from(String(rows[0].data_base64), 'base64'),
  };
}

/** Admins can see photos of draft authors too, for the editor preview. */
export async function getAnyPhoto(id: number) {
  const rows = await query<Row>(
    'SELECT content_type, data_base64 FROM author_photos WHERE author_id = $1',
    [id]
  );
  if (!rows[0]) return null;
  return {
    contentType: String(rows[0].content_type),
    bytes: Buffer.from(String(rows[0].data_base64), 'base64'),
  };
}
