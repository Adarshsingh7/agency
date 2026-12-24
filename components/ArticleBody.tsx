import React from 'react';
import {
  INLINE_LINK_PATTERN,
  slugify,
  type ArticleBlock,
} from '@/lib/article-content';

const INLINE_PATTERN = new RegExp(
  INLINE_LINK_PATTERN.source + '|\\*\\*([^*]+)\\*\\*|`([^`]+)`',
  'g'
);

/** Renders text, turning `[label](url)` into links, `**bold**` into <strong> and backticks into <code>. */
export function InlineText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const start = match.index ?? 0;
    if (start > cursor) nodes.push(text.slice(cursor, start));
    if (match[3] !== undefined) {
      nodes.push(<strong key={`b-${start}`}>{match[3]}</strong>);
    } else if (match[4] !== undefined) {
      nodes.push(
        <code
          key={`c-${start}`}
          className="font-mono text-[0.9em] bg-light-surface-container-low px-1 rounded-DEFAULT break-words"
        >
          {match[4]}
        </code>
      );
    } else {
      const href = match[2];
      const external = /^https?:\/\//i.test(href);
      nodes.push(
        <a
          key={`${start}-${href}`}
          href={href}
          {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
          className="underline text-light-primary hover:text-light-on-surface"
        >
          {match[1]}
        </a>
      );
    }
    cursor = start + match[0].length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));

  return <>{nodes}</>;
}

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="flex flex-col gap-gutter-md">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2
                key={index}
                id={slugify(block.text)}
                className="font-headline text-headline-md uppercase text-light-on-surface pt-gutter-sm scroll-mt-24"
              >
                {block.text}
              </h2>
            );
          case 'h3':
            return (
              <h3
                key={index}
                id={slugify(block.text)}
                className="font-title text-title-lg text-light-on-surface scroll-mt-24"
              >
                {block.text}
              </h3>
            );
          case 'p':
            return (
              <p
                key={index}
                className="font-body text-body-lg text-light-on-surface leading-relaxed"
              >
                <InlineText text={block.text} />
              </p>
            );
          case 'code':
            return (
              <pre
                key={index}
                tabIndex={0}
                className="overflow-x-auto border-2 border-ink rounded-DEFAULT bg-light-surface-container-lowest p-gutter-md font-mono text-body-md text-light-on-surface leading-relaxed"
              >
                <code>{block.text}</code>
              </pre>
            );
          case 'ul':
          case 'ol': {
            const List = block.type;
            return (
              <List
                key={index}
                className={`${
                  block.type === 'ul' ? 'list-disc' : 'list-decimal'
                } pl-6 flex flex-col gap-2 font-body text-body-lg text-light-on-surface leading-relaxed marker:text-light-primary`}
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <InlineText text={item} />
                  </li>
                ))}
              </List>
            );
          }
          case 'image':
            return (
              <figure key={index} className="flex flex-col gap-gutter-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto border-2 border-ink rounded-DEFAULT bg-light-surface-container-lowest"
                />
                {block.caption && (
                  <figcaption className="font-body text-body-md text-light-on-surface-variant">
                    <InlineText text={block.caption} />
                  </figcaption>
                )}
              </figure>
            );
          case 'video':
            return (
              <figure key={index} className="flex flex-col gap-gutter-xs">
                <video
                  src={block.src}
                  aria-label={block.alt}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-auto border-2 border-ink rounded-DEFAULT bg-ink"
                />
                {block.caption && (
                  <figcaption className="font-body text-body-md text-light-on-surface-variant">
                    <InlineText text={block.caption} />
                  </figcaption>
                )}
              </figure>
            );
          case 'quote':
            return (
              <blockquote
                key={index}
                className="border-l-4 border-ochre bg-light-surface-container-low pl-gutter-lg pr-gutter-md py-gutter-md font-body text-body-lg italic text-light-on-surface"
              >
                <InlineText text={block.text} />
                {block.cite && (
                  <footer className="pt-gutter-xs not-italic font-label text-label-lg text-light-primary">
                    — {block.cite}
                  </footer>
                )}
              </blockquote>
            );
          case 'table':
            return (
              <figure key={index} className="flex flex-col gap-gutter-xs">
                <div className="overflow-x-auto border-2 border-ink rounded-DEFAULT bg-light-surface-container-lowest">
                  <table className="w-full text-left border-collapse font-body text-body-md text-light-on-surface">
                    <thead>
                      <tr>
                        {block.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="bg-ochre text-on-ochre font-label text-label-lg uppercase px-gutter-md py-gutter-sm border-b-2 border-ink align-bottom"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, rowIndex) => (
                        <tr
                          key={rowIndex}
                          className="border-t border-ink first:border-t-0"
                        >
                          {row.map((cell, cellIndex) =>
                            cellIndex === 0 ? (
                              <th
                                key={cellIndex}
                                scope="row"
                                className="px-gutter-md py-gutter-sm align-top font-bold"
                              >
                                <InlineText text={cell} />
                              </th>
                            ) : (
                              <td
                                key={cellIndex}
                                className="px-gutter-md py-gutter-sm align-top"
                              >
                                <InlineText text={cell} />
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {block.caption && (
                  <figcaption className="font-body text-body-md text-light-on-surface-variant">
                    <InlineText text={block.caption} />
                  </figcaption>
                )}
              </figure>
            );
        }
      })}
    </div>
  );
}
