import type { Metadata } from 'next';

/**
 * Production origin used for canonicals, sitemap, robots, Open Graph and JSON-LD.
 * Set NEXT_PUBLIC_SITE_URL at build time. The fallback is derived from the
 * studio's contact email domain.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://scribble.studio'
).replace(/\/+$/, '');

export const SITE_NAME = 'SPPEEDY™ Creative Studio';
export const SITE_EMAIL = 'hello@scribble.studio';
export const SITE_DESCRIPTION =
  'Creative and engineering studio for social media management, digital marketing, video editing, software development and technical SEO.';

export const OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'SPPEEDY™ Creative Studio: SMM, SEO, video editing and web development',
};

export function absoluteUrl(path = '/') {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}

interface PageSeo {
  /** Full document title, kept near 60 characters or less. */
  title: string;
  /** Meta description, roughly 120–160 characters. */
  description: string;
  path: string;
  type?: 'website' | 'article';
  authors?: string[];
}

// Next.js replaces (does not deep-merge) nested openGraph/twitter objects,
// so every page builds the complete set here.
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  authors,
}: PageSeo): Metadata {
  const shared = {
    title,
    description,
    url: absoluteUrl(path),
    siteName: SITE_NAME,
    locale: 'en_US',
    images: [OG_IMAGE],
  };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph:
      type === 'article'
        ? { ...shared, type: 'article', authors }
        : { ...shared, type: 'website' },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function webPageSchema(
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage',
  path: string,
  name: string,
  description: string
) {
  return {
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map(
      (item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })
    ),
  };
}

export function itemListSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'ItemList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
