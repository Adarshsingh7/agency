import React from 'react';
import Link from 'next/link';
import { ScribbleImage } from '@/components/ScribbleImage';
import { AUTHOR_ROLE_LABEL, type ArticleAuthor } from '@/lib/author-types';
import { authorPath } from '@/lib/seo';

/** Round headshot, or the person's initial when no photo is uploaded. */
export function AuthorAvatar({
  author,
  size = 64,
}: {
  author: Pick<ArticleAuthor, 'name' | 'photoUrl' | 'photoAlt'>;
  size?: number;
}) {
  const style = { width: size, height: size };
  if (author.photoUrl) {
    return (
      <ScribbleImage
        src={author.photoUrl}
        alt={author.photoAlt || `Photo of ${author.name}`}
        sizes={`${size}px`}
        className="object-cover border-2 border-ink rounded-full shrink-0"
        // Width and height keep the layout stable while the photo loads.
        width={size}
        height={size}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      style={style}
      className="shrink-0 border-2 border-ink rounded-full bg-blush text-on-blush flex items-center justify-center font-headline"
    >
      {author.name.charAt(0).toUpperCase()}
    </span>
  );
}

/** Profile card used on the Studio page and under articles. */
export function AuthorCard({
  author,
  compact = false,
}: {
  author: ArticleAuthor;
  compact?: boolean;
}) {
  return (
    <article className="h-full bg-light-surface-container-lowest border-2 border-ink sketch-border p-gutter-lg ink-shadow-sm flex flex-col gap-gutter-md">
      <div className="flex items-center gap-gutter-md">
        <AuthorAvatar author={author} size={compact ? 56 : 80} />
        <div className="flex flex-col gap-1 min-w-0">
          <span className="font-label text-label-sm uppercase text-light-primary">
            {AUTHOR_ROLE_LABEL[author.role]}
          </span>
          <h3 className="font-headline text-headline-md uppercase text-light-on-surface">
            <Link href={authorPath(author.slug)} className="hover:text-light-primary">
              {author.name}
            </Link>
          </h3>
          {author.jobTitle && (
            <span className="font-hand text-hand-md text-light-primary">{author.jobTitle}</span>
          )}
        </div>
      </div>
      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
        {compact && author.bio.length > 180 ? `${author.bio.slice(0, 177).trimEnd()}…` : author.bio}
      </p>
      <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-lg">
        <Link href={authorPath(author.slug)} className="underline text-light-primary hover:text-light-on-surface">
          View profile
        </Link>
        {author.links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer me"
            className="underline hover:text-light-primary"
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}
