import type { MetadataRoute } from 'next';
import {
  BLOG_ARTICLES,
  CASE_STUDIES,
  SITE_LAUNCH_DATE,
} from '@/lib/scribble-data';
import { absoluteUrl, entryDates } from '@/lib/seo';

// lastModified comes from each entry's own dates, never from the build time,
// so crawlers only see a change when content really changed.
const latest = (dates: string[]) =>
  dates.reduce((a, b) => (new Date(b) > new Date(a) ? b : a), SITE_LAUNCH_DATE);

export default function sitemap(): MetadataRoute.Sitemap {
  const blogDates = BLOG_ARTICLES.map((a) => entryDates(a).modified);
  const caseDates = CASE_STUDIES.map((c) => entryDates(c).modified);

  const pages: { path: string; lastModified: string }[] = [
    { path: '/', lastModified: latest([...blogDates, ...caseDates]) },
    { path: '/services', lastModified: SITE_LAUNCH_DATE },
    { path: '/cases', lastModified: latest(caseDates) },
    { path: '/studio', lastModified: SITE_LAUNCH_DATE },
    { path: '/blogs', lastModified: latest(blogDates) },
    { path: '/contact', lastModified: SITE_LAUNCH_DATE },
    ...CASE_STUDIES.map((c) => ({
      path: `/cases/${c.slug}`,
      lastModified: entryDates(c).modified,
    })),
    ...BLOG_ARTICLES.map((a) => ({
      path: `/blogs/${a.slug}`,
      lastModified: entryDates(a).modified,
    })),
  ];

  return pages.map(({ path, lastModified }) => ({
    url: absoluteUrl(path),
    lastModified: new Date(lastModified),
  }));
}
