import React from 'react';
import Link from 'next/link';
import { isAdmin } from '@/lib/admin-auth';
import { listReels } from '@/lib/reels';
import { STATUS_LABELS, isVerified, type ReelJob, type ReelStatus } from '@/lib/reel-types';

export const dynamic = 'force-dynamic';

const badge = 'inline-block rounded-full border-2 border-ink px-gutter-sm font-label text-label-sm uppercase';

export default async function ReelsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  // Signed-out visitors still get this page rendered, so check on its own.
  if (!(await isAdmin())) return null;

  let reels: ReelJob[] = [];
  let dbError = '';
  try {
    reels = await listReels();
  } catch (error) {
    dbError = error instanceof Error ? error.message : 'Database unavailable.';
  }

  const { status } = await searchParams;
  const shown = status ? reels.filter((r) => r.status === status) : reels;
  const rated = reels.filter((r) => r.score !== null);
  const average = rated.length ? (rated.reduce((n, r) => n + r.score!, 0) / rated.length).toFixed(1) : '—';
  const filters: Array<[string, string, number]> = [
    ['', 'All', reels.length],
    ...(Object.keys(STATUS_LABELS) as ReelStatus[]).map(
      (s): [string, string, number] => [s, STATUS_LABELS[s], reels.filter((r) => r.status === s).length]
    ),
  ];

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-display text-display-lg uppercase">Reels</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {rated.length} rated · average {average} · {reels.filter((r) => isVerified(r.score)).length} Claude verified
          </p>
        </div>
        <div className="flex items-center gap-gutter-md">
          <Link href="/dashboard/reels/settings" className="underline font-label text-label-lg">
            Settings
          </Link>
          <Link
            href="/dashboard/reels/new"
            className="rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press px-gutter-lg py-gutter-sm font-label text-label-lg uppercase"
          >
            + New reel
          </Link>
        </div>
      </div>

      {dbError && (
        <p role="alert" className="border-2 border-crimson bg-blush p-gutter-md font-body text-body-md">
          Could not reach the database: {dbError}
        </p>
      )}

      <nav className="flex flex-wrap gap-gutter-sm">
        {filters.map(([key, text, count]) => (
          <Link
            key={key}
            href={key ? `/dashboard/reels?status=${key}` : '/dashboard/reels'}
            className={`${badge} ${(status ?? '') === key ? 'bg-ochre' : 'bg-light-surface'}`}
          >
            {text} ({count})
          </Link>
        ))}
      </nav>

      {shown.length === 0 && !dbError && (
        <p className="font-body text-body-md text-light-on-surface-variant">No reels here yet.</p>
      )}

      <div className="grid gap-gutter-md grid-cols-2 md:grid-cols-4">
        {shown.map((r) => (
          <Link
            key={r.id}
            href={`/dashboard/reels/${r.id}`}
            className="bg-light-surface border-2 border-ink rounded-DEFAULT p-gutter-md flex flex-col gap-gutter-sm font-body text-body-md"
          >
            {r.coverUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={r.coverUrl} alt="" className="w-full aspect-[9/12] object-cover rounded-DEFAULT" />
            ) : (
              <div className="w-full aspect-[9/12] rounded-DEFAULT bg-light-surface-container-high" />
            )}
            <strong>{r.title}</strong>
            <span className="flex flex-wrap gap-1">
              <span className={badge}>{STATUS_LABELS[r.status]}</span>
              {r.score !== null && <span className={badge}>{r.score}/10</span>}
              {isVerified(r.score) && <span className={`${badge} bg-light-secondary-container`}>✓ Claude verified</span>}
            </span>
            <span className="text-label-sm text-light-on-surface-variant">
              #{r.id} · {r.language}
              {r.version > 0 && ` · v${r.version}`}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
