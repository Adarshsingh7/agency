import 'server-only';
import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { ReelError } from '@/lib/reels';

/** Signs-in check and error handling shared by the reel routes. */
export async function reelRoute(work: () => Promise<unknown>) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  try {
    return NextResponse.json((await work()) ?? { ok: true });
  } catch (error) {
    if (error instanceof ReelError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error('[admin/reels]', error);
    return NextResponse.json({ error: 'Something went wrong. Try again.' }, { status: 500 });
  }
}
