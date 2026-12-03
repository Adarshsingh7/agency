import { blocksToText, countWords } from '@/lib/article-content';
import { parseMarkdownBlocks } from '@/lib/markdown-blocks';
import type { PostInput } from '@/lib/post-types';

export interface Check {
  group: 'SEO' | 'GEO';
  label: string;
  ok: boolean;
  tip: string;
}

/** Live checklist shown in the editor. Advice only; nothing blocks publishing. */
export function scorePost(post: PostInput): { checks: Check[]; score: number; words: number } {
  const blocks = parseMarkdownBlocks(post.bodyMd);
  const words = countWords(blocks);
  const text = blocksToText(blocks).toLowerCase();
  const seoTitle = post.seoTitle || post.title;
  const desc = post.seoDescription;
  const focus = post.keywords[0]?.toLowerCase();
  const h2s = blocks.filter((b) => b.type === 'h2').length;
  const images = blocks.filter((b) => b.type === 'image');
  const internalLinks = (post.bodyMd.match(/\]\(\/[^)\s]*\)/g) ?? []).length;
  const externalLinks = (post.bodyMd.match(/\]\(https?:\/\/[^)\s]+\)/g) ?? []).length;

  const checks: Check[] = [
    { group: 'SEO', label: 'SEO title is 30–60 characters', ok: seoTitle.length >= 30 && seoTitle.length <= 60, tip: `Now ${seoTitle.length}. Google cuts titles near 60.` },
    { group: 'SEO', label: 'Meta description is 120–160 characters', ok: desc.length >= 120 && desc.length <= 160, tip: `Now ${desc.length}.` },
    { group: 'SEO', label: 'Focus keyword is set', ok: Boolean(focus), tip: 'The first keyword is treated as the focus keyword.' },
    { group: 'SEO', label: 'Focus keyword is in the title', ok: Boolean(focus) && seoTitle.toLowerCase().includes(focus!), tip: 'Put the main phrase near the start of the title.' },
    { group: 'SEO', label: 'Focus keyword is in the description', ok: Boolean(focus) && desc.toLowerCase().includes(focus!), tip: 'Mention it naturally in the meta description.' },
    { group: 'SEO', label: 'Focus keyword is in the article', ok: Boolean(focus) && text.includes(focus!), tip: 'Use it in the intro and a heading, without stuffing.' },
    { group: 'SEO', label: 'Slug is short and readable', ok: post.slug.length > 0 && post.slug.length <= 60, tip: 'Keep it under about 60 characters.' },
    { group: 'SEO', label: 'Article has 600+ words', ok: words >= 600, tip: `Now ${words} words.` },
    { group: 'SEO', label: 'Uses 2+ H2 sections', ok: h2s >= 2, tip: 'Break the article up with ## headings.' },
    { group: 'SEO', label: 'Cover image has alt text', ok: Boolean(post.coverImageUrl) && Boolean(post.coverImageAlt), tip: 'Describe the image for screen readers and image search.' },
    { group: 'SEO', label: 'All inline images have alt text', ok: images.every((i) => i.type === 'image' && i.alt), tip: 'Fill the [brackets] in ![alt](url).' },
    { group: 'SEO', label: 'Links to another page on this site', ok: internalLinks >= 1, tip: 'Add an internal link such as [our services](/services).' },
    { group: 'GEO', label: 'Excerpt answers the topic in 1–2 sentences', ok: post.excerpt.length >= 80, tip: 'AI answers often quote the opening summary.' },
    { group: 'GEO', label: 'Key takeaways added (3+)', ok: post.keyTakeaways.length >= 3, tip: 'Short, self-contained bullets are easy to cite.' },
    { group: 'GEO', label: 'FAQ added (2+ questions)', ok: post.faqs.length >= 2, tip: 'Also publishes FAQPage structured data.' },
    { group: 'GEO', label: 'Cites sources', ok: post.sources.length + externalLinks >= 1, tip: 'Link to the primary source for every statistic.' },
    { group: 'GEO', label: 'Has a named author', ok: Boolean(post.author), tip: 'Real authorship builds trust (E-E-A-T).' },
  ];

  const passed = checks.filter((c) => c.ok).length;
  return { checks, score: Math.round((passed / checks.length) * 100), words };
}
