import { NextRequest, NextResponse } from 'next/server';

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

    const referenceId = `SCR-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        name,
        email,
        services,
        budget: budget || 'Flexible',
        notes,
        receivedAt: new Date().toISOString(),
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
