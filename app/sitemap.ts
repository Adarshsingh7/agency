import type { MetadataRoute } from 'next';
import { BLOG_ARTICLES, CASE_STUDIES } from '@/lib/scribble-data';
import { absoluteUrl } from '@/lib/seo';

// No lastModified: the content has no real edit dates, and a build timestamp
// would teach crawlers to ignore the field.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/services',
    '/cases',
    '/studio',
    '/blogs',
    '/contact',
    ...CASE_STUDIES.map((c) => `/cases/${c.slug}`),
    ...BLOG_ARTICLES.map((a) => `/blogs/${a.slug}`),
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
