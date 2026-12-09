import { NextRequest, NextResponse } from 'next/server';
import { unsubscribeEmail, verifyUnsubscribeToken } from '@/lib/subscribers';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email =
    typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const token = typeof body?.token === 'string' ? body.token : '';

  if (!email || !verifyUnsubscribeToken(email, token)) {
    return NextResponse.json(
      { error: 'This unsubscribe link is not valid.' },
      { status: 400 }
    );
  }

  try {
    await unsubscribeEmail(email);
  } catch (error) {
    console.error('[newsletter] unsubscribe failed', error);
    return NextResponse.json(
      { error: 'Could not unsubscribe right now. Please try again.' },
      { status: 500 }
    );
  }
  return NextResponse.json({ ok: true });
}
