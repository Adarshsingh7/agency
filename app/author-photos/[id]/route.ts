import { NextRequest } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { getAnyPhoto, getPublicPhoto } from '@/lib/authors';

// Lives outside /api so search and AI crawlers are allowed to fetch it.
// The URL carries ?v=<version>, so a long cache lifetime is safe.
export const dynamic = 'force-dynamic';

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, ctx: Ctx) {
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return new Response('Not found', { status: 404 });

  const admin = await isAdmin();
  let photo = null;
  try {
    // Photos of draft authors are only visible to a signed-in admin.
    photo = admin ? await getAnyPhoto(id) : await getPublicPhoto(id);
  } catch (error) {
    console.error('[author-photos] read failed', error);
    return new Response('Unavailable', { status: 503 });
  }
  if (!photo) return new Response('Not found', { status: 404 });

  return new Response(new Uint8Array(photo.bytes), {
    headers: {
      'Content-Type': photo.contentType,
      'Content-Length': String(photo.bytes.length),
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'",
      'Cache-Control': admin
        ? 'private, no-store'
        : 'public, max-age=31536000, immutable',
    },
  });
}
