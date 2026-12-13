import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isAdmin } from '@/lib/admin-auth';
import { getReel, ReelError } from '@/lib/reels';
import { connections } from '@/lib/reel-publish';
import { STATUS_LABELS, isVerified, type ReelDetail } from '@/lib/reel-types';
import { ReelActions } from '@/components/dashboard/ReelActions';

export const dynamic = 'force-dynamic';

const badge = 'inline-block rounded-full border-2 border-ink px-gutter-sm font-label text-label-sm uppercase';
const box = 'bg-light-surface border-2 border-ink rounded-DEFAULT p-gutter-lg flex flex-col gap-gutter-sm';
const heading = 'font-headline text-headline-md uppercase';

export default async function ReelPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return null;

  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  let reel: ReelDetail;
  try {
    reel = await getReel(id);
  } catch (error) {
    if (error instanceof ReelError) notFound();
    throw error;
  }
  const latest = reel.versions[0];
  const board = latest?.storyboard as { hook?: string; original_hook?: string; hook_options?: string[] } | undefined;

  return (
    <div className="flex flex-col gap-gutter-lg font-body text-body-md">
      <Link href="/dashboard/reels" className="underline">
        ← All reels
      </Link>
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <h1 className="font-headline text-headline-md">
          #{reel.id} {reel.title}
        </h1>
        <span className={badge}>{STATUS_LABELS[reel.status]}</span>
        {reel.score !== null && <span className={badge}>{reel.score}/10</span>}
        {isVerified(reel.score) && <span className={`${badge} bg-light-secondary-container`}>✓ Claude verified</span>}
      </div>
      {reel.error && <p className="text-crimson">{reel.error}</p>}

      <div className="grid gap-gutter-lg md:grid-cols-[320px_1fr] items-start">
        {latest ? (
          <video className="w-full aspect-[9/16] bg-ink rounded-DEFAULT" src={latest.videoUrl} poster={latest.coverUrl || undefined} controls playsInline />
        ) : (
          <p className="text-light-on-surface-variant">No video yet.</p>
        )}

        <div className="flex flex-col gap-gutter-md">
          <ReelActions reel={reel} ready={connections()} />

          {latest && (
            <section className={box}>
              <h2 className={heading}>Instagram caption</h2>
              <p className="whitespace-pre-wrap select-all">{latest.caption}</p>
              {board?.hook && (
                <p>
                  <strong>Hook used:</strong> {board.hook}
                </p>
              )}
              {board?.original_hook && board.original_hook !== board.hook && <p>Original hook: {board.original_hook}</p>}
              {!!board?.hook_options?.length && <p>Other options: {board.hook_options.join(' | ')}</p>}
              {latest.notes && <p>Claude&apos;s rating notes: {latest.notes}</p>}
              <p className="text-label-sm">
                Voice: {latest.voice} · version {latest.n}
              </p>
              {latest.driveUrl && (
                <a className="underline" href={latest.driveUrl} target="_blank" rel="noreferrer">
                  Drive link
                </a>
              )}
            </section>
          )}

          {reel.publications.length > 0 && (
            <section className={box}>
              <h2 className={heading}>Publishing</h2>
              {reel.publications.map((p) => (
                <p key={p.id}>
                  v{p.version} {p.platform}:{' '}
                  {p.url ? (
                    <a className="underline" href={p.url} target="_blank" rel="noreferrer">
                      {p.status}
                    </a>
                  ) : (
                    p.status
                  )}
                  {p.error && <span className="text-crimson"> {p.error}</span>}
                </p>
              ))}
            </section>
          )}

          <section className={box}>
            <h2 className={heading}>Script</h2>
            <p className="whitespace-pre-wrap">{reel.script}</p>
            {reel.addonPrompt && <p className="whitespace-pre-wrap">Add-on prompt: {reel.addonPrompt}</p>}
            <div className="flex flex-wrap gap-gutter-sm">
              {reel.refs.map((r) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={r.url} src={r.url} alt={r.name} title={r.purpose} className="h-24 rounded-DEFAULT" />
              ))}
            </div>
            <p className="text-label-sm">
              Voiceover: {reel.language}
              {reel.lockScript && ' · script locked'}
            </p>
          </section>

          {reel.reviews.length > 0 && (
            <section className={box}>
              <h2 className={heading}>Review history</h2>
              {reel.reviews.map((r) => (
                <p key={r.id}>
                  v{r.version} {r.decision}
                  {r.categories.length > 0 && ` [${r.categories.join(', ')}]`}
                  {r.reason && `: ${r.reason}`}
                </p>
              ))}
            </section>
          )}

          {reel.versions.length > 1 && (
            <section className={box}>
              <h2 className={heading}>Earlier versions</h2>
              {reel.versions.slice(1).map((v) => (
                <a key={v.n} className="underline" href={v.videoUrl} target="_blank" rel="noreferrer">
                  Version {v.n} ({v.score ?? '—'}/10)
                </a>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
