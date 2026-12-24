/**
 * Structured article content. Articles are a list of blocks instead of plain
 * paragraphs, so they can hold headings, lists, tables and source links.
 *
 * Text fields (paragraphs, list items, table cells) accept inline links written
 * as `[label](https://example.com)`.
 */
export type ArticleBlock =
  | { type: 'h2' | 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'code'; text: string; lang?: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | {
      type: 'table';
      headers: string[];
      rows: string[][];
      /** Shown under the table; use it to name the source and sample. */
      caption?: string;
    }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'video'; src: string; alt: string; caption?: string }
  | { type: 'quote'; text: string; cite?: string };

/** A page the article's facts come from. */
export interface ArticleSource {
  label: string;
  publisher: string;
  url: string;
  /** ISO 8601 date the page was read and the figures were checked. */
  accessedAt: string;
}

export const INLINE_LINK_PATTERN = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g;

/** Removes link, **bold** and `code` markup, keeping the visible text. */
export function stripLinks(text: string) {
  return text.replace(INLINE_LINK_PATTERN, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');
}

/** Plain-text version of the blocks, for structured data and read time. */
export function blocksToText(blocks: ArticleBlock[]) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case 'h2':
        case 'h3':
        case 'p':
          return stripLinks(block.text);
        case 'code':
          return block.text;
        case 'ul':
        case 'ol':
          return block.items.map(stripLinks).join('\n');
        case 'image':
        case 'video':
          return [block.alt, block.caption].filter(Boolean).join('. ');
        case 'quote':
          return stripLinks(block.text);
        case 'table':
          return [block.headers, ...block.rows]
            .map((row) => row.map(stripLinks).join(' | '))
            .join('\n');
      }
    })
    .join('\n\n');
}

export function countWords(blocks: ArticleBlock[]) {
  return blocksToText(blocks).split(/\s+/).filter(Boolean).length;
}

/** "4 min read", at 200 words per minute and never below one minute. */
export function estimateReadTime(blocks: ArticleBlock[]) {
  const minutes = Math.max(1, Math.round(countWords(blocks) / 200));
  return `${minutes} min read`;
}

/** URL-safe id for a heading, so sections can be linked to. */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
