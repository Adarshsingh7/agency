import { NextRequest, NextResponse } from 'next/server';
import { addSubscriber, unsubscribeUrl } from '@/lib/subscribers';
import { sendSubscriberNotification, sendWelcomeEmail } from '@/lib/mailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

export async function POST(req: NextRequest) {
  let email = '';
  try {
    const body = await req.json();
    email =
      typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  } catch {
    return NextResponse.json(
      { error: 'Unable to subscribe right now. Please try again.' },
      { status: 400 }
    );
  }

  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  try {
    const { created } = await addSubscriber(email);
    // Only email for new or returning addresses, so repeat sign-ups stay quiet.
    if (created) {
      await Promise.all([
        sendSubscriberNotification(email),
        sendWelcomeEmail(email, unsubscribeUrl(email)),
      ]);
    }
  } catch (error) {
    console.error('[newsletter] could not save subscriber', error);
    return NextResponse.json(
      { error: 'Could not subscribe right now. Please try again in a moment.' },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { ok: true, email, subscribedAt: new Date().toISOString() },
    { status: 201 }
  );
}
