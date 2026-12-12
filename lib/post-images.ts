import 'server-only';
import { randomUUID } from 'node:crypto';
import { query } from '@/lib/db';
import { detectImageType } from '@/lib/authors';
import { POST_IMAGE_MAX_BYTES } from '@/lib/post-types';

/**
 * Images uploaded from the post editor. They are kept in the database because the
 * production filesystem is read-only and does not survive a deploy.
 */

const isGif = (bytes: Uint8Array) =>
  bytes.length > 12 && /^GIF8[79]a$/.test(String.fromCharCode(...bytes.slice(0, 6)));

/** Stores an image and returns the site-relative URL that serves it. */
export async function savePostImage(bytes: Uint8Array) {
  if (bytes.length === 0) throw new Error('The file is empty.');
  if (bytes.length > POST_IMAGE_MAX_BYTES)
    throw new Error(`The image must be smaller than ${POST_IMAGE_MAX_BYTES / 1_000_000} MB.`);
  // The type comes from the file's first bytes, never from the browser's label.
  const type = detectImageType(bytes) ?? (isGif(bytes) ? 'image/gif' : null);
  if (!type) throw new Error('Upload a JPG, PNG, WebP or GIF image.');
  // A random id, so images of unpublished drafts cannot be guessed.
  const id = randomUUID();
  await query('INSERT INTO post_images (id, content_type, data_base64) VALUES ($1, $2, $3)', [
    id,
    type,
    Buffer.from(bytes).toString('base64'),
  ]);
  return `/post-images/${id}`;
}

export async function getPostImage(id: string) {
  const rows = await query<Record<string, unknown>>(
    'SELECT content_type, data_base64 FROM post_images WHERE id = $1',
    [id]
  );
  if (!rows[0]) return null;
  return {
    contentType: String(rows[0].content_type),
    bytes: Buffer.from(String(rows[0].data_base64), 'base64'),
  };
}
