import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { listSubscribers } from '@/lib/subscribers';

export const dynamic = 'force-dynamic';

// Guards against spreadsheet formula injection from attacker-chosen emails.
const cell = (v: string) => {
  const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return `"${safe.replace(/"/g, '""')}"`;
};

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }
  try {
    const rows = await listSubscribers();
    const csv = [
      'email,status,joined_at,unsubscribed_at',
      ...rows.map((s) =>
        [
          cell(s.email),
          s.unsubscribedAt ? 'unsubscribed' : 'subscribed',
          s.createdAt,
          s.unsubscribedAt ?? '',
        ].join(',')
      ),
    ].join('\n');
    return new Response(csv + '\n', {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="subscribers.csv"',
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('[admin/subscribers] export failed', error);
    return NextResponse.json({ error: 'Could not export subscribers.' }, { status: 500 });
  }
}
