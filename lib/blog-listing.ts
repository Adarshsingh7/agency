import type { BlogArticle } from '@/lib/scribble-data';
import { pageMetadata } from '@/lib/seo';
import type { Topic } from '@/lib/post-types';

export const BLOG_PAGE_SIZE = 12;

export const BLOG_TOPICS: { id: Topic; label: string; name: string; description: string }[] = [
  {
    id: 'smm',
    label: 'SMM',
    name: 'Social Media Marketing',
    description:
      'Practical notes on social media marketing: content planning, platform rules, influencer campaigns and measuring results, from the SPPEEDY studio team.',
  },
  {
    id: 'seo',
    label: 'SEO',
    name: 'SEO',
    description:
      'Practical SEO guides on technical audits, indexing, local and multilingual search, schema markup and site migrations, from the SPPEEDY studio team.',
  },
  {
    id: 'video',
    label: 'Video',
    name: 'Video Editing',
    description:
      'Video editing notes on hooks, retention, captions, loudness and export settings for YouTube, Reels and Shorts, from the SPPEEDY studio team.',
  },
  {
    id: 'dev',
    label: 'Dev',
    name: 'Web Development',
    description:
      'Web development guides on APIs, payments, databases, performance and privacy rules, with working examples, from the SPPEEDY studio team.',
  },
];

export const findBlogTopic = (id: string) => BLOG_TOPICS.find((t) => t.id === id);

/** /blogs, /blogs/page/2, /blogs/topic/seo, /blogs/topic/seo/page/2 */
export function blogListPath(page = 1, topic?: Topic) {
  const base = topic ? `/blogs/topic/${topic}` : '/blogs';
  return page > 1 ? `${base}/page/${page}` : base;
}

export function blogListSeo(page = 1, topic?: Topic) {
  const info = topic && findBlogTopic(topic);
  const suffix = page > 1 ? ` (Page ${page})` : '';
  return {
    title: info
      ? `${info.name} Articles${suffix} | SPPEEDY™ Blog`
      : `SEO, Social Media & Video Blog${suffix} | SPPEEDY™ Studio`,
    description:
      (page > 1 ? `Page ${page}. ` : '') +
      (info
        ? info.description
        : 'Essays and field notes on social media marketing, technical SEO, video editing for retention and building fast websites, from our studio team.'),
  };
}

export const blogListMetadata = (page = 1, topic?: Topic) =>
  pageMetadata({ ...blogListSeo(page, topic), path: blogListPath(page, topic) });

/** One page of the blog list, or null when that page does not exist. */
export function paginateArticles(all: BlogArticle[], page: number, topic?: Topic) {
  const lead = all.find((a) => a.featured);
  const inTopic = (a: BlogArticle) => !topic || a.topic.includes(topic);
  // The featured essay sits above the grid on page 1, so it never repeats in it.
  const grid = all.filter((a) => a !== lead && inTopic(a));
  const totalPages = Math.max(1, Math.ceil(grid.length / BLOG_PAGE_SIZE));
  if (page > totalPages) return null;

  const first = page === 1;
  return {
    totalPages,
    articles: grid.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE),
    featured: first && lead && inTopic(lead) ? lead : undefined,
    // Pinned posts get their own "Start here" row. They stay in the grid too.
    important:
      first && !topic
        ? all
            .filter((a) => a.important && !a.noindex && a !== lead)
            .sort(
              (a, b) =>
                (a.importantOrder ?? 0) - (b.importantOrder ?? 0) ||
                new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
            )
            .slice(0, 3)
        : [],
  };
}
