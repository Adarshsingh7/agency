import 'server-only';
import { query } from '@/lib/db';

/**
 * Images uploaded before the editor moved to Cloudinary live in the database.
 * Published posts may still link to them, so they stay readable.
 */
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
