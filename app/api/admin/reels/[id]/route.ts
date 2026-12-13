import { after, NextRequest } from 'next/server';
import {
  ReelError,
  approveReel,
  deleteReel,
  failReel,
  getReel,
  heartbeatReel,
  rejectReel,
  requeueReel,
  saveMetrics,
  submitReel,
} from '@/lib/reels';
import { copyToDrive, startPublishing } from '@/lib/reel-publish';
import { reelRoute } from '@/lib/reel-http';

export const dynamic = 'force-dynamic';
// Uploading to the social platforms takes minutes.
export const maxDuration = 300;

type Ctx = { params: Promise<{ id: string }> };

async function idOf(ctx: Ctx) {
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id) || id < 1) throw new ReelError('Bad id.');
  return id;
}

export const GET = (_req: NextRequest, ctx: Ctx) => reelRoute(async () => ({ reel: await getReel(await idOf(ctx)) }));

export const DELETE = (_req: NextRequest, ctx: Ctx) => reelRoute(async () => deleteReel(await idOf(ctx)));

export const PATCH = (req: NextRequest, ctx: Ctx) =>
  reelRoute(async () => {
    const id = await idOf(ctx);
    const body = (await req.json().catch(() => null)) ?? {};
    switch (body.action) {
      case 'approve':
        return approveReel(id);
      case 'reject':
        return rejectReel(id, body);
      case 'requeue':
        return requeueReel(id);
      case 'metrics':
        return saveMetrics(id, body);
      case 'drive':
        return copyToDrive(id);
      case 'publish':
        after(await startPublishing(id, body.platforms));
        return;
      case 'heartbeat':
        return heartbeatReel(id);
      case 'fail':
        return failReel(id, body.message);
      case 'submit':
        return { version: await submitReel(id, body) };
      default:
        throw new ReelError('Unknown action.');
    }
  });
