import type { ArticleBlock } from '@/lib/article-content';

/**
 * Converts the dashboard's markdown-style editor text into ArticleBlock[].
 *
 *   ## Heading / ### Sub-heading   (#### and deeper render as a sub-heading)
 *   Paragraphs (inline: [label](https://url), [internal](/services), **bold**, `code`)
 *   ```lang ... ```   fenced code block, kept exactly as typed
 *   - bullet list          1. numbered list
 *   > quote   (last line "> — Author" becomes the citation)
 *   ![alt text](https://image-url "Optional caption")
 *   ![title](https://video-url.mp4 "Optional caption")   .mp4 and .webm play as video
 *   | A | B |   tables, with a |---|---| row, optional "Caption: ..." line after
 */

const IMAGE_LINE = /^!\[([^\]]*)\]\(\s*(\S+?)(?:\s+"([^"]*)")?\s*\)$/;

export function isSafeUrl(url: string) {
  return /^https?:\/\//i.test(url) || (url.startsWith('/') && !url.startsWith('//'));
}

/** Opening code fence, e.g. ``` or ```sql. */
const FENCE_LINE = /^```\s*([\w+#.-]*)\s*$/;

const VIDEO_URL = /\.(mp4|webm)([?#]|$)/i;

const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());

export function parseMarkdownBlocks(markdown: string): ArticleBlock[] {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const blocks: ArticleBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trimEnd();
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    const fence = FENCE_LINE.exec(trimmed);
    if (fence) {
      const code: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== '```') {
        code.push(lines[i].trimEnd());
        i++;
      }
      i++; // closing fence
      blocks.push({
        type: 'code',
        text: code.join('\n'),
        ...(fence[1] && { lang: fence[1] }),
      });
      continue;
    }

    const heading = /^(#{1,6})\s+(.+)$/.exec(trimmed);
    if (heading) {
      blocks.push({
        type: heading[1].length >= 3 ? 'h3' : 'h2',
        text: heading[2].trim(),
      });
      i++;
      continue;
    }

    const image = IMAGE_LINE.exec(trimmed);
    if (image && isSafeUrl(image[2])) {
      blocks.push({
        type: VIDEO_URL.test(image[2]) ? 'video' : 'image',
        alt: image[1].trim(),
        src: image[2],
        ...(image[3] && { caption: image[3].trim() }),
      });
      i++;
      continue;
    }

    if (trimmed.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = splitRow(lines[i]);
        const isSeparator = cells.every((c) => /^:?-{2,}:?$/.test(c));
        if (!isSeparator) rows.push(cells);
        i++;
      }
      let caption: string | undefined;
      const next = lines[i]?.trim();
      if (next && /^caption:/i.test(next)) {
        caption = next.replace(/^caption:\s*/i, '');
        i++;
      }
      if (rows.length > 0) {
        blocks.push({
          type: 'table',
          headers: rows[0],
          rows: rows.slice(1),
          ...(caption && { caption }),
        });
      }
      continue;
    }

    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      let cite: string | undefined;
      const last = quoteLines[quoteLines.length - 1];
      if (quoteLines.length > 1 && /^[—–-]{1,2}\s*\S/.test(last)) {
        cite = last.replace(/^[—–-]{1,2}\s*/, '');
        quoteLines.pop();
      }
      blocks.push({
        type: 'quote',
        text: quoteLines.join(' ').trim(),
        ...(cite && { cite }),
      });
      continue;
    }

    if (/^[-*]\s+/.test(trimmed) || /^\d+[.)]\s+/.test(trimmed)) {
      const ordered = /^\d+[.)]\s+/.test(trimmed);
      const pattern = ordered ? /^\d+[.)]\s+/ : /^[-*]\s+/;
      const items: string[] = [];
      while (i < lines.length && pattern.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(pattern, '').trim());
        i++;
      }
      blocks.push({ type: ordered ? 'ol' : 'ul', items });
      continue;
    }

    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6}\s|>|\||[-*]\s|\d+[.)]\s)/.test(lines[i].trim()) &&
      !IMAGE_LINE.test(lines[i].trim()) &&
      !FENCE_LINE.test(lines[i].trim())
    ) {
      paragraph.push(lines[i].trim());
      i++;
    }
    if (paragraph.length === 0) {
      // Defensive: never loop forever on an unmatched line.
      paragraph.push(trimmed);
      i++;
    }
    blocks.push({ type: 'p', text: paragraph.join(' ') });
  }

  return blocks;
}
