import { NextRequest } from 'next/server';
import { createReel, listReels } from '@/lib/reels';
import { reelRoute } from '@/lib/reel-http';

export const dynamic = 'force-dynamic';

export const GET = () => reelRoute(async () => ({ reels: await listReels() }));

export const POST = (req: NextRequest) =>
  reelRoute(async () => ({ reel: await createReel((await req.json().catch(() => null)) ?? {}) }));
