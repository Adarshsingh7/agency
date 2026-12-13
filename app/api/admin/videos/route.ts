import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { createVideo, listVideos, parseNewVideo } from '@/lib/videos';

export const dynamic = 'force-dynamic';

const signedOut = () => NextResponse.json({ error: 'Not signed in.' }, { status: 401 });

export async function GET(req: NextRequest) {
  if (!(await isAdmin())) return signedOut();
  const status = req.nextUrl.searchParams.get('status');
  try {
    const videos = await listVideos(status === 'pending' || status === 'done' ? status : undefined);
    return NextResponse.json({ videos });
  } catch (error) {
    console.error('[admin/videos] list failed', error);
    return NextResponse.json({ error: 'Could not load the videos.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return signedOut();
  const parsed = parseNewVideo(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  try {
    return NextResponse.json({ video: await createVideo(parsed.value) }, { status: 201 });
  } catch (error) {
    console.error('[admin/videos] create failed', error);
    return NextResponse.json({ error: 'Could not save the request.' }, { status: 500 });
  }
}
