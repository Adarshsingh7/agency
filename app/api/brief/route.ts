import { NextRequest, NextResponse } from 'next/server';
import { sendBriefEmail } from '@/lib/mailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const notes = typeof body?.notes === 'string' ? body.notes.trim() : '';
    const budget = typeof body?.budget === 'string' ? body.budget.trim() : '';
    const services = Array.isArray(body?.services)
      ? body.services.filter((s: unknown): s is string => typeof s === 'string')
      : [];

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your name or brand.' },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid work email address.' },
        { status: 400 }
      );
    }

    if (services.length === 0) {
      return NextResponse.json(
        { error: 'Pick at least one service so we can route your brief.' },
        { status: 400 }
      );
    }

    const referenceId = `SPD-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const receivedAt = new Date().toISOString();
    const normalizedBudget = budget || 'Flexible';

    try {
      const { sent } = await sendBriefEmail({
        referenceId,
        name,
        email,
        services,
        budget: normalizedBudget,
        notes,
        receivedAt,
      });
      // Email is not configured: never tell the visitor it worked.
      if (!sent) throw new Error('SMTP is not configured');
    } catch (mailError) {
      console.error('[brief] SMTP delivery failed', mailError);
      return NextResponse.json(
        {
          error:
            'Could not send your brief right now. Please email info@sppeedy.com directly.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        name,
        email,
        services,
        budget: normalizedBudget,
        notes,
        receivedAt,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to parse brief submission. Please try again.' },
      { status: 400 }
    );
  }
}
