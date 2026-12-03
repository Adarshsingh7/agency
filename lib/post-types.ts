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
  author: string;
  canonicalUrl: string;
  noindex: boolean;
  featured: boolean;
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
  canonicalUrl: '',
  noindex: false,
  featured: false,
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
