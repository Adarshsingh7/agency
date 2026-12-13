import React from 'react';
import { isAdmin } from '@/lib/admin-auth';
import { listVideos } from '@/lib/videos';
import { formatDisplayDate } from '@/lib/seo';
import type { VideoRequest } from '@/lib/video-types';
import { VideoRequestForm } from '@/components/dashboard/VideoRequestForm';
import { VideoResultForm } from '@/components/dashboard/VideoResultForm';

export const dynamic = 'force-dynamic';

const badge = 'inline-block rounded-full border-2 border-ink px-gutter-sm font-label text-label-sm uppercase';

export default async function VideosPage() {
  // Signed-out visitors still get this page rendered, so check on its own.
  if (!(await isAdmin())) return null;

  let videos: VideoRequest[] = [];
  let dbError = '';
  try {
    videos = await listVideos();
  } catch (error) {
    dbError = error instanceof Error ? error.message : 'Database unavailable.';
  }

  const rated = videos.filter((v) => v.score !== null);
  const average = rated.length
    ? (rated.reduce((sum, v) => sum + (v.score ?? 0), 0) / rated.length).toFixed(1)
    : '—';

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-display text-display-lg uppercase">Videos</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          {videos.filter((v) => v.status === 'pending').length} pending · {rated.length} rated ·
          average {average} · {videos.filter((v) => v.claudeVerified).length} Claude verified
        </p>
      </div>

      {dbError && (
        <p role="alert" className="border-2 border-crimson bg-blush p-gutter-md font-body text-body-md">
          Could not reach the database: {dbError}
        </p>
      )}

      <VideoRequestForm />

      {videos.length === 0 && !dbError && (
        <p className="font-body text-body-md text-light-on-surface-variant">No video requests yet.</p>
      )}

      {videos.map((v) => (
        <article
          key={v.id}
          className="bg-light-surface border-2 border-ink rounded-DEFAULT p-gutter-lg flex flex-col gap-gutter-sm font-body text-body-md"
        >
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <h2 className="font-headline text-headline-md">{v.title}</h2>
            <span className={`${badge} ${v.status === 'done' ? 'bg-ochre' : 'bg-light-surface-container-high'}`}>
              {v.status === 'done' ? 'Done' : 'Pending'}
            </span>
            {v.score !== null && <span className={badge}>{v.score} / 10</span>}
            {v.claudeVerified && <span className={`${badge} bg-light-secondary-container`}>✓ Claude verified</span>}
          </div>
          <p className="text-label-sm text-light-on-surface-variant">
            #{v.id} · {v.language}
            {v.voice && ` · Voice: ${v.voice}`} · Added {formatDisplayDate(v.createdAt)}
          </p>
          {v.audioUrl && <audio controls preload="none" src={v.audioUrl} />}
          <details>
            <summary className="cursor-pointer underline">Script</summary>
            <p className="whitespace-pre-wrap pt-gutter-sm">{v.script}</p>
          </details>
          <VideoResultForm video={v} />
        </article>
      ))}
    </div>
  );
}
