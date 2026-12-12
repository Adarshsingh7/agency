import { NextRequest } from 'next/server';
import { getPostImage } from '@/lib/post-images';

// Lives outside /api so search and AI crawlers are allowed to fetch it.
// An upload never changes (a new file gets a new id), so it can be cached for a year.
export const dynamic = 'force-dynamic';

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, ctx: Ctx) {
  const { id } = await ctx.params;
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response('Not found', { status: 404 });

  let image = null;
  try {
    image = await getPostImage(id);
  } catch (error) {
    console.error('[post-images] read failed', error);
    return new Response('Unavailable', { status: 503 });
  }
  if (!image) return new Response('Not found', { status: 404 });

  return new Response(new Uint8Array(image.bytes), {
    headers: {
      'Content-Type': image.contentType,
      'Content-Length': String(image.bytes.length),
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'",
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
