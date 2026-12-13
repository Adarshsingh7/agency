import { NextRequest } from 'next/server';
import { saveReelSettings } from '@/lib/reels';
import { reelRoute } from '@/lib/reel-http';

export const dynamic = 'force-dynamic';

export const PUT = (req: NextRequest) =>
  reelRoute(async () => ({ settings: await saveReelSettings((await req.json().catch(() => null)) ?? {}) }));
