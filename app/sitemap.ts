import type { MetadataRoute } from 'next';
import { CASE_STUDIES, SITE_LAUNCH_DATE } from '@/lib/scribble-data';
import { SERVICE_PAGES } from '@/lib/service-pages';
import { REGION_PAGES } from '@/lib/region-pages';
import { getAllArticles } from '@/lib/posts';
import { getPublishedAuthors } from '@/lib/authors';
import { absoluteUrl, authorPath, entryDates } from '@/lib/seo';

// Refreshed on every dashboard save; this is a safety net for direct DB edits.
export const revalidate = 3600;

// lastModified comes from each entry's own dates, never from the build time,
// so crawlers only see a change when content really changed.
const latest = (dates: string[]) =>
  dates.reduce((a, b) => (new Date(b) > new Date(a) ? b : a), SITE_LAUNCH_DATE);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = (await getAllArticles()).filter((a) => !a.noindex);
  const people = await getPublishedAuthors();
  const blogDates = articles.map((a) => entryDates(a).modified);
  const caseDates = CASE_STUDIES.map((c) => entryDates(c).modified);

  const pages: { path: string; lastModified: string }[] = [
    { path: '/', lastModified: latest([...blogDates, ...caseDates]) },
    { path: '/services', lastModified: SITE_LAUNCH_DATE },
    ...SERVICE_PAGES.map((s) => ({
      path: s.path,
      lastModified: SITE_LAUNCH_DATE,
    })),
    ...REGION_PAGES.map((r) => ({
      path: r.path,
      lastModified: SITE_LAUNCH_DATE,
    })),
    ...(CASE_STUDIES.length > 0
      ? [{ path: '/cases', lastModified: latest(caseDates) }]
      : []),
    { path: '/studio', lastModified: SITE_LAUNCH_DATE },
    { path: '/blogs', lastModified: latest(blogDates) },
    { path: '/contact', lastModified: SITE_LAUNCH_DATE },
    ...CASE_STUDIES.map((c) => ({
      path: `/cases/${c.slug}`,
      lastModified: entryDates(c).modified,
    })),
    ...articles.map((a) => ({
      path: `/blogs/${a.slug}`,
      lastModified: entryDates(a).modified,
    })),
    ...people.map((p) => ({
      path: authorPath(p.slug),
      lastModified: p.updatedAt,
    })),
  ];

  return pages.map(({ path, lastModified }) => ({
    url: absoluteUrl(path),
    lastModified: new Date(lastModified),
  }));
}
