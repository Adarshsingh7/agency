import React from 'react';
import type { Metadata } from 'next';
import { BlogsExplorer } from '@/components/BlogsExplorer';
import { NewsletterStrip } from '@/components/NewsletterStrip';
import { getAllArticles } from '@/lib/posts';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata, webPageSchema, breadcrumbSchema, itemListSchema } from '@/lib/seo';

const TITLE = 'SEO, Social Media & Video Blog | SPPEEDY™ Studio';
const DESCRIPTION =
  'Essays and field notes on social media marketing, technical SEO, video editing for retention and building fast websites, from our studio team.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/blogs',
});

// Refreshed immediately on dashboard saves; this is only a safety net.
export const revalidate = 300;

export default async function BlogsPage() {
  const articles = await getAllArticles();
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('CollectionPage', '/blogs', TITLE, DESCRIPTION),
          breadcrumbSchema([{ name: 'Blog', path: '/blogs' }]),
          itemListSchema(
            articles.map((a) => ({ name: a.title, path: `/blogs/${a.slug}` }))
          ),
        ]}
      />
      <BlogsExplorer articles={articles} />
      <NewsletterStrip />
    </>
  );
}
