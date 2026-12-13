import { NextRequest } from 'next/server';
import { claimReel } from '@/lib/reels';
import { reelRoute } from '@/lib/reel-http';

export const dynamic = 'force-dynamic';

export const POST = (req: NextRequest) =>
  reelRoute(async () => claimReel(String((await req.json().catch(() => null))?.worker || 'local')));
