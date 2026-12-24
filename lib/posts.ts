import 'server-only';
import { cache } from 'react';
import { query } from '@/lib/db';
import { getPublishedArticleAuthors } from '@/lib/authors';
import type { ArticleAuthor } from '@/lib/author-types';
import { estimateReadTime, type ArticleSource } from '@/lib/article-content';
import { parseMarkdownBlocks, isSafeUrl } from '@/lib/markdown-blocks';
import { BLOG_ARTICLES, type BlogArticle } from '@/lib/scribble-data';
import { SITE_NAME } from '@/lib/seo';
import {
  TOPICS,
  slugify,
  type PostInput,
  type PostRecord,
  type Topic,
} from '@/lib/post-types';

type Row = Record<string, unknown>;

const parseJson = <T,>(value: unknown, fallback: T): T => {
  try {
    return JSON.parse(String(value ?? '')) as T;
  } catch {
    return fallback;
  }
};

const iso = (value: unknown) =>
  value ? new Date(value as string | Date).toISOString() : null;

function toRecord(row: Row): PostRecord {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt),
    seoTitle: String(row.seo_title),
    seoDescription: String(row.seo_description),
    keywords: parseJson<string[]>(row.keywords, []),
    topics: parseJson<Topic[]>(row.topics, []),
    categoryLabel: String(row.category_label),
    coverImageUrl: String(row.cover_image_url),
    coverImageAlt: String(row.cover_image_alt),
    bodyMd: String(row.body_md),
    keyTakeaways: parseJson<string[]>(row.key_takeaways, []),
    faqs: parseJson<PostRecord['faqs']>(row.faqs, []),
    sources: parseJson<PostRecord['sources']>(row.sources, []),
    author: String(row.author_name),
    authorId: row.author_id == null ? null : Number(row.author_id),
    canonicalUrl: String(row.canonical_url),
    noindex: Boolean(row.noindex),
    featured: Boolean(row.featured),
    important: Boolean(row.important),
    importantOrder: Number(row.important_order ?? 0),
    status: row.status === 'published' ? 'published' : 'draft',
    publishedAt: iso(row.published_at),
    createdAt: iso(row.created_at)!,
    updatedAt: iso(row.updated_at)!,
  };
}

/* ------------------------------ validation ------------------------------ */

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';
const cleanList = (v: unknown, max: number, itemMax: number) =>
  (Array.isArray(v) ? v : [])
    .map((x) => clean(x, itemMax))
    .filter(Boolean)
    .slice(0, max);

/** Validates and normalises untrusted dashboard input. */
export function parsePostInput(
  raw: unknown
): { ok: true; value: PostInput } | { ok: false; error: string } {
  const b = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;

  const title = clean(b.title, 160);
  if (!title) return { ok: false, error: 'Title is required.' };

  const slug = slugify(clean(b.slug, 120) || title);
  if (!slug) return { ok: false, error: 'Slug is required.' };

  const coverImageUrl = clean(b.coverImageUrl, 2000);
  if (coverImageUrl && !isSafeUrl(coverImageUrl))
    return { ok: false, error: 'Cover image must be an http(s) URL or start with /.' };

  const canonicalUrl = clean(b.canonicalUrl, 2000);
  if (canonicalUrl && !/^https?:\/\//i.test(canonicalUrl))
    return { ok: false, error: 'Canonical URL must start with http(s)://.' };

  const sources = (Array.isArray(b.sources) ? b.sources : [])
    .map((s) => {
      const o = (s ?? {}) as Record<string, unknown>;
      return {
        label: clean(o.label, 200),
        publisher: clean(o.publisher, 120),
        url: clean(o.url, 2000),
      };
    })
    .filter((s) => s.label && s.url);
  if (sources.some((s) => !/^https?:\/\//i.test(s.url)))
    return { ok: false, error: 'Every source URL must start with http(s)://.' };

  const faqs = (Array.isArray(b.faqs) ? b.faqs : [])
    .map((f) => {
      const o = (f ?? {}) as Record<string, unknown>;
      return { question: clean(o.question, 300), answer: clean(o.answer, 2000) };
    })
    .filter((f) => f.question && f.answer);

  const status = b.status === 'published' ? 'published' : 'draft';
  let publishedAt: string | null = null;
  if (status === 'published') {
    const when = typeof b.publishedAt === 'string' && b.publishedAt ? new Date(b.publishedAt) : new Date();
    if (Number.isNaN(when.getTime())) return { ok: false, error: 'Publish date is invalid.' };
    publishedAt = when.toISOString();
  } else if (typeof b.publishedAt === 'string' && b.publishedAt) {
    // A draft may carry a planned publish date; it only goes live once status is 'published'.
    const planned = new Date(b.publishedAt);
    if (!Number.isNaN(planned.getTime())) publishedAt = planned.toISOString();
  }

  return {
    ok: true,
    value: {
      title,
      slug,
      excerpt: clean(b.excerpt, 500),
      seoTitle: clean(b.seoTitle, 120),
      seoDescription: clean(b.seoDescription, 320),
      keywords: cleanList(b.keywords, 20, 60),
      topics: (Array.isArray(b.topics) ? b.topics : []).filter((t): t is Topic =>
        (TOPICS as readonly string[]).includes(t as string)
      ),
      categoryLabel: clean(b.categoryLabel, 80),
      coverImageUrl,
      coverImageAlt: clean(b.coverImageAlt, 300),
      bodyMd: typeof b.bodyMd === 'string' ? b.bodyMd.slice(0, 200_000) : '',
      keyTakeaways: cleanList(b.keyTakeaways, 8, 300),
      faqs: faqs.slice(0, 15),
      sources: sources.slice(0, 30),
      author: clean(b.author, 80),
      authorId:
        Number.isInteger(Number(b.authorId)) && Number(b.authorId) > 0
          ? Number(b.authorId)
          : null,
      canonicalUrl,
      noindex: Boolean(b.noindex),
      featured: Boolean(b.featured),
      important: Boolean(b.important),
      importantOrder: Number.isFinite(Number(b.importantOrder))
        ? Math.max(-1000, Math.min(1000, Math.trunc(Number(b.importantOrder))))
        : 0,
      status,
      publishedAt,
    },
  };
}

/* --------------------------------- CRUD --------------------------------- */

/** The columns the dashboard list shows. Article bodies are left out on purpose. */
export type PostSummary = Pick<
  PostRecord,
  'id' | 'slug' | 'title' | 'author' | 'authorId' | 'important' | 'status' | 'publishedAt' | 'updatedAt'
>;

/** One page of posts, last edited first. A page past the end returns the last page. */
export async function listPostsAdminPage(
  requestedPage: number,
  pageSize: number
): Promise<{ posts: PostSummary[]; total: number; page: number; totalPages: number }> {
  const [{ count }] = await query<{ count: number }>('SELECT COUNT(*)::int AS count FROM posts');
  const total = Number(count);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const rows = await query<Row>(
    `SELECT id, slug, title, author_name, author_id, important, status, published_at, updated_at
       FROM posts ORDER BY updated_at DESC, id DESC LIMIT $1 OFFSET $2`,
    [pageSize, (page - 1) * pageSize]
  );
  const posts = rows.map((row) => ({
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    author: String(row.author_name),
    authorId: row.author_id == null ? null : Number(row.author_id),
    important: Boolean(row.important),
    status: row.status === 'published' ? ('published' as const) : ('draft' as const),
    publishedAt: iso(row.published_at),
    updatedAt: iso(row.updated_at)!,
  }));
  return { posts, total, page, totalPages };
}

export async function getPostById(id: number): Promise<PostRecord | null> {
  const rows = await query<Row>('SELECT * FROM posts WHERE id = $1', [id]);
  return rows[0] ? toRecord(rows[0]) : null;
}

/** Slugs already taken by built-in articles can't be reused. */
export const isBuiltInSlug = (slug: string) =>
  BLOG_ARTICLES.some((a) => a.slug === slug);

export async function savePost(
  input: PostInput,
  id?: number
): Promise<{ post: PostRecord; previousSlug?: string }> {
  const values = [
    input.slug,
    input.title,
    input.excerpt,
    input.seoTitle,
    input.seoDescription,
    JSON.stringify(input.keywords),
    JSON.stringify(input.topics),
    input.categoryLabel,
    input.coverImageUrl,
    input.coverImageAlt,
    input.bodyMd,
    JSON.stringify(input.keyTakeaways),
    JSON.stringify(input.faqs),
    JSON.stringify(input.sources),
    input.author,
    input.canonicalUrl,
    input.noindex,
    input.featured,
    input.status,
    input.publishedAt,
    input.authorId,
    input.important,
    input.importantOrder,
  ];

  if (id === undefined) {
    const rows = await query<Row>(
      `INSERT INTO posts (slug, title, excerpt, seo_title, seo_description, keywords, topics,
         category_label, cover_image_url, cover_image_alt, body_md, key_takeaways, faqs, sources,
         author_name, canonical_url, noindex, featured, status, published_at,
         author_id, important, important_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23)
       RETURNING *`,
      values
    );
    return { post: toRecord(rows[0]) };
  }

  const previous = await getPostById(id);
  if (!previous) throw new Error('Post not found.');
  const rows = await query<Row>(
    `UPDATE posts SET slug=$1, title=$2, excerpt=$3, seo_title=$4, seo_description=$5, keywords=$6,
       topics=$7, category_label=$8, cover_image_url=$9, cover_image_alt=$10, body_md=$11,
       key_takeaways=$12, faqs=$13, sources=$14, author_name=$15, canonical_url=$16, noindex=$17,
       featured=$18, status=$19, published_at=$20, author_id=$21, important=$22,
       important_order=$23, updated_at=NOW()
     WHERE id=$24 RETURNING *`,
    [...values, id]
  );
  return { post: toRecord(rows[0]), previousSlug: previous.slug };
}

/**
 * Puts a draft live without going through the editor. A publish date already set
 * on the draft is kept (a future one schedules it); otherwise it is now.
 * Returns null if there is no draft with that id.
 */
export async function publishPost(id: number): Promise<PostRecord | null> {
  const rows = await query<Row>(
    `UPDATE posts SET status = 'published', published_at = COALESCE(published_at, NOW()),
       updated_at = NOW()
     WHERE id = $1 AND status = 'draft' RETURNING *`,
    [id]
  );
  return rows[0] ? toRecord(rows[0]) : null;
}

export async function deletePost(id: number): Promise<string | null> {
  const rows = await query<Row>('DELETE FROM posts WHERE id = $1 RETURNING slug', [id]);
  return rows[0] ? String(rows[0].slug) : null;
}

export async function slugTaken(slug: string, exceptId?: number) {
  if (isBuiltInSlug(slug)) return true;
  const rows = await query<Row>('SELECT id FROM posts WHERE slug = $1', [slug]);
  return rows.some((r) => Number(r.id) !== exceptId);
}

/* ------------------------- public (site) reading ------------------------ */

const TOPIC_LABEL: Record<Topic, string> = {
  smm: 'SMM',
  seo: 'SEO',
  video: 'Video Editing',
  dev: 'Software Dev',
};

const TILTS = ['-rotate-1', 'rotate-1'];

export function recordToArticle(post: PostRecord, author?: ArticleAuthor): BlogArticle {
  const content = parseMarkdownBlocks(post.bodyMd);
  const sources: ArticleSource[] = post.sources.map((s) => ({
    label: s.label,
    publisher: s.publisher || new URL(s.url).hostname.replace(/^www\./, ''),
    url: s.url,
    accessedAt: post.updatedAt,
  }));

  return {
    id: `db-${post.id}`,
    slug: post.slug,
    publishedAt: post.publishedAt ?? post.createdAt,
    updatedAt: post.updatedAt,
    seoTitle: post.seoTitle || `${post.title} | ${SITE_NAME}`,
    seoDescription: post.seoDescription || post.excerpt,
    featured: post.featured,
    topic: post.topics as BlogArticle['topic'],
    categoryLabel:
      post.categoryLabel || post.topics.map((t) => TOPIC_LABEL[t]).join(' · ') || 'Blog',
    readTime: estimateReadTime(content),
    title: post.title,
    excerpt: post.excerpt,
    visual: post.coverImageUrl
      ? {
          kind: 'photo',
          src: post.coverImageUrl,
          alt: post.coverImageAlt || post.title,
        }
      : {
          kind: 'sketchcard',
          kicker: post.categoryLabel || 'Studio note',
          headline: post.title.length > 22 ? 'NEW NOTE' : post.title.toUpperCase(),
          subnote: post.excerpt.slice(0, 70),
          tone: 'ochre',
        },
    variant: post.id % 2 ? 'default' : 'periwinkle',
    tilt: TILTS[post.id % 2],
    content,
    sources: sources.length ? sources : undefined,
    keywords: post.keywords,
    keyTakeaways: post.keyTakeaways.length ? post.keyTakeaways : undefined,
    faqs: post.faqs.length ? post.faqs : undefined,
    author: post.author || undefined,
    authors: author ? [author] : undefined,
    important: post.important || undefined,
    importantOrder: post.importantOrder,
    imageUrl: post.coverImageUrl || undefined,
    canonicalUrl: post.canonicalUrl || undefined,
    noindex: post.noindex || undefined,
  };
}

async function publishedPosts(): Promise<BlogArticle[]> {
  try {
    const rows = await query<Row>(
      `SELECT * FROM posts WHERE status = 'published' AND published_at <= NOW()
       ORDER BY published_at DESC`
    );
    // Only published author profiles show up; a draft author falls back to the byline.
    const authors = await getPublishedArticleAuthors();
    return rows.map((r) => {
      const post = toRecord(r);
      return recordToArticle(
        post,
        post.authorId === null ? undefined : authors.get(post.authorId)
      );
    });
  } catch (error) {
    // The site must keep working even if the database is unreachable.
    console.error('[posts] could not read posts from the database:', error);
    return [];
  }
}

/** Built-in articles plus published dashboard posts, newest first. */
export const getAllArticles = cache(async (): Promise<BlogArticle[]> => {
  const fromDb = await publishedPosts();
  const profiles = await getPublishedArticleAuthors();
  const bySlug = new Map([...profiles.values()].map((a) => [a.slug, a]));
  // Articles written in code can point at a dashboard author by slug.
  const builtIn = BLOG_ARTICLES.map((a) => {
    const profile = a.authorSlug ? bySlug.get(a.authorSlug) : undefined;
    return profile ? { ...a, authors: [profile] } : a;
  });
  return [...builtIn, ...fromDb].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
});

/** Articles pinned as important, in the order set in the dashboard. */
export const getImportantArticles = cache(
  async (limit = 3): Promise<BlogArticle[]> => {
    const all = await getAllArticles();
    return all
      .filter((a) => a.important && !a.noindex)
      .sort(
        (a, b) =>
          (a.importantOrder ?? 0) - (b.importantOrder ?? 0) ||
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
      .slice(0, limit);
  }
);

export const getArticleBySlug = cache(async (slug: string) => {
  const all = await getAllArticles();
  return all.find((a) => a.slug === slug) ?? null;
});
