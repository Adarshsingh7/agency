import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { deleteVideo, parseVideoResult, updateVideo } from '@/lib/videos';

export const dynamic = 'force-dynamic';

type Ctx = { params: Promise<{ id: string }> };

async function authedId(ctx: Ctx) {
  if (!(await isAdmin())) {
    return { error: NextResponse.json({ error: 'Not signed in.' }, { status: 401 }) };
  }
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) {
    return { error: NextResponse.json({ error: 'Bad id.' }, { status: 400 }) };
  }
  return { id };
}

const notFound = () => NextResponse.json({ error: 'Video not found.' }, { status: 404 });

export async function PATCH(req: NextRequest, ctx: Ctx) {
  const auth = await authedId(ctx);
  if (auth.error) return auth.error;

  const parsed = parseVideoResult(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  try {
    const video = await updateVideo(auth.id, parsed.value);
    return video ? NextResponse.json({ video }) : notFound();
  } catch (error) {
    console.error('[admin/videos] update failed', error);
    return NextResponse.json({ error: 'Could not save the result.' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, ctx: Ctx) {
  const auth = await authedId(ctx);
  if (auth.error) return auth.error;

  try {
    return (await deleteVideo(auth.id)) ? NextResponse.json({ ok: true }) : notFound();
  } catch (error) {
    console.error('[admin/videos] delete failed', error);
    return NextResponse.json({ error: 'Could not delete the video.' }, { status: 500 });
  }
}
