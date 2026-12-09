import type { Metadata } from 'next';

/**
 * Production origin used for canonicals, sitemap, robots, Open Graph and JSON-LD.
 * Set NEXT_PUBLIC_SITE_URL at build time. The fallback is the production domain.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://sppeedy.com'
).replace(/\/+$/, '');

export const SITE_NAME = 'SPPEEDY™ Creative Studio';
export const SITE_EMAIL = 'info@sppeedy.com';
export const SITE_LOCATION = {
  city: 'Kanpur',
  region: 'Uttar Pradesh',
  country: 'IN',
  label: 'Kanpur, Uttar Pradesh, India',
} as const;
export const SITE_DESCRIPTION =
  'Remote-first creative & engineering studio serving startups, D2C brands, and businesses worldwide with SEO, SMM, video editing, and Next.js development.';

/**
 * Verified social and directory profile URLs used in Organization `sameAs`
 * schema and the site footer. Update handles to match live profiles.
 */
export const SITE_SOCIALS = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/company/sppeedy?_l=en_US' },
  { label: 'Instagram', url: 'https://www.instagram.com/sppeedy.official/' },
  { label: 'X', url: 'https://x.com/sppeedyofficial' },
  { label: 'YouTube', url: 'https://www.youtube.com/channel/UCqbyhQ_wKYQv4L2xgdpj0YQ' },
  { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597157287755' },
  { label: 'GitHub', url: 'https://github.com/sppeedyofficial' },
] as const;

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
  /** ISO 8601 dates, used for article Open Graph tags. */
  publishedTime?: string;
  modifiedTime?: string;
  /** Absolute or site-relative image for Open Graph / Twitter cards. */
  image?: string;
  keywords?: string[];
  /** Overrides the self-referencing canonical. */
  canonical?: string;
  noindex?: boolean;
}

/** Published and modified dates for an entry, modified defaulting to published. */
export function entryDates(entry: { publishedAt: string; updatedAt?: string }) {
  return {
    published: entry.publishedAt,
    modified: entry.updatedAt ?? entry.publishedAt,
  };
}

/** "Dec 3, 2026". Pinned to UTC so the date never shifts with the server's zone. */
export function formatDisplayDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

// Next.js replaces (does not deep-merge) nested openGraph/twitter objects,
// so every page builds the complete set here.
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  authors,
  publishedTime,
  modifiedTime,
  image,
  keywords,
  canonical,
  noindex,
}: PageSeo): Metadata {
  const images = image
    ? [{ url: image.startsWith('/') ? absoluteUrl(image) : image }]
    : [OG_IMAGE];
  const shared = {
    title,
    description,
    url: absoluteUrl(path),
    siteName: SITE_NAME,
    locale: 'en_US',
    images,
  };

  return {
    title: { absolute: title },
    description,
    ...(keywords?.length && { keywords }),
    ...(noindex && { robots: { index: false, follow: true } }),
    alternates: { canonical: canonical || absoluteUrl(path) },
    openGraph:
      type === 'article'
        ? { ...shared, type: 'article', authors, publishedTime, modifiedTime }
        : { ...shared, type: 'website' },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
  };
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function webPageSchema(
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage',
  path: string,
  name: string,
  description: string,
  dates?: { published: string; modified: string }
) {
  return {
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    ...(dates && { datePublished: dates.published, dateModified: dates.modified }),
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

export function faqPageSchema(
  path: string,
  faqs: { question: string; answer: string }[]
) {
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export const authorPath = (slug: string) => `/authors/${slug}`;

/** schema.org Person for an author profile. Photo, bio and profile links are only
 *  included when the author really has them. */
export function personSchema(author: {
  slug: string;
  name: string;
  jobTitle: string;
  bio: string;
  photoUrl: string;
  links: { url: string }[];
  expertise: string[];
}) {
  return {
    '@type': 'Person',
    '@id': `${absoluteUrl(authorPath(author.slug))}#person`,
    name: author.name,
    ...(author.jobTitle && { jobTitle: author.jobTitle }),
    ...(author.bio && { description: author.bio }),
    url: absoluteUrl(authorPath(author.slug)),
    ...(author.photoUrl && { image: absoluteUrl(author.photoUrl) }),
    ...(author.links.length > 0 && { sameAs: author.links.map((l) => l.url) }),
    ...(author.expertise.length > 0 && { knowsAbout: author.expertise }),
    worksFor: { '@id': ORGANIZATION_ID },
  };
}
