import React from 'react';
import { notFound } from 'next/navigation';
import { BlogsExplorer } from '@/components/BlogsExplorer';
import { NewsletterStrip } from '@/components/NewsletterStrip';
import { JsonLd } from '@/components/JsonLd';
import { getAllArticles } from '@/lib/posts';
import { blogListPath, blogListSeo, findBlogTopic, paginateArticles } from '@/lib/blog-listing';
import { breadcrumbSchema, itemListSchema, webPageSchema } from '@/lib/seo';
import type { Topic } from '@/lib/post-types';

/** Shared by /blogs, its numbered pages and the topic pages. */
export async function BlogListPage({ page = 1, topic }: { page?: number; topic?: Topic }) {
  const list = paginateArticles(await getAllArticles(), page, topic);
  if (!list) notFound();

  const path = blogListPath(page, topic);
  const seo = blogListSeo(page, topic);
  const info = topic && findBlogTopic(topic);
  const shown = [...(list.featured ? [list.featured] : []), ...list.articles];

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('CollectionPage', path, seo.title, seo.description),
          breadcrumbSchema([
            { name: 'Blog', path: '/blogs' },
            ...(info ? [{ name: info.name, path: blogListPath(1, topic) }] : []),
          ]),
          itemListSchema(shown.map((a) => ({ name: a.title, path: `/blogs/${a.slug}` }))),
        ]}
      />
      <BlogsExplorer {...list} page={page} topic={topic} />
      <NewsletterStrip />
    </>
  );
}
