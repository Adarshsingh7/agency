import React from 'react';
import type { Metadata } from 'next';
import { BlogsExplorer } from '@/components/BlogsExplorer';
import { NewsletterStrip } from '@/components/NewsletterStrip';
import { BLOG_ARTICLES } from '@/lib/scribble-data';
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

export default function BlogsPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('CollectionPage', '/blogs', TITLE, DESCRIPTION),
          breadcrumbSchema([{ name: 'Blog', path: '/blogs' }]),
          itemListSchema(
            BLOG_ARTICLES.map((a) => ({ name: a.title, path: `/blogs/${a.slug}` }))
          ),
        ]}
      />
      <BlogsExplorer />
      <NewsletterStrip />
    </>
  );
}
