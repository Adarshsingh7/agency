/** Types shared by the server (DB, API) and the dashboard editor. */

export const TOPICS = ['smm', 'seo', 'video', 'dev'] as const;
export type Topic = (typeof TOPICS)[number];

export interface PostSource {
  label: string;
  publisher: string;
  url: string;
}

export interface PostFaq {
  question: string;
  answer: string;
}

export interface PostInput {
  title: string;
  slug: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  topics: Topic[];
  categoryLabel: string;
  coverImageUrl: string;
  coverImageAlt: string;
  /** Markdown-style source, parsed into blocks when rendered. */
  bodyMd: string;
  keyTakeaways: string[];
  faqs: PostFaq[];
  sources: PostSource[];
  /** Old plain-text byline. Used only when no author profile is chosen. */
  author: string;
  /** The author profile for this post (one per post), or null. */
  authorId: number | null;
  canonicalUrl: string;
  noindex: boolean;
  featured: boolean;
  /** Pinned to the "Start here" sections; lower importantOrder comes first. */
  important: boolean;
  importantOrder: number;
  status: 'draft' | 'published';
  /** ISO date-time; null for drafts. */
  publishedAt: string | null;
}

export interface PostRecord extends PostInput {
  id: number;
  createdAt: string;
  updatedAt: string;
}

export const EMPTY_POST: PostInput = {
  title: '',
  slug: '',
  excerpt: '',
  seoTitle: '',
  seoDescription: '',
  keywords: [],
  topics: [],
  categoryLabel: '',
  coverImageUrl: '',
  coverImageAlt: '',
  bodyMd: '',
  keyTakeaways: [],
  faqs: [],
  sources: [],
  author: '',
  authorId: null,
  canonicalUrl: '',
  noindex: false,
  featured: false,
  important: false,
  importantOrder: 0,
  status: 'draft',
  publishedAt: null,
};

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');

/** Upload limit for images added from the post editor. */
export const POST_IMAGE_MAX_BYTES = 2_000_000;
