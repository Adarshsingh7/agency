import type { Metadata, Viewport } from 'next';
import { Anton, Caveat, DM_Sans } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { GoogleTag } from '@/components/GoogleTag';
import { HideOnDashboard } from '@/components/HideOnDashboard';
import { PageTransition } from '@/components/PageTransition';
import { JsonLd } from '@/components/JsonLd';
import {
  ORGANIZATION_ID,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  SITE_SOCIALS,
  SITE_URL,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/seo';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const dmSans = DM_Sans({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const caveat = Caveat({
  weight: ['700'],
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
});

// Page-level title, description, canonical and social tags come from
// pageMetadata() in each route, so no canonical is inherited by mistake.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  // Set GOOGLE_SITE_VERIFICATION to verify the site in Search Console.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F6F4EF',
};

const SITE_GRAPH = [
  {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: 'Sppeedy Studio',
    url: SITE_URL,
    logo: absoluteUrl('/apple-icon'),
    email: SITE_EMAIL,
    description: SITE_DESCRIPTION,
    sameAs: SITE_SOCIALS.map((s) => s.url),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: SITE_EMAIL,
      availableLanguage: ['English'],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
      },
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_LOCATION.city,
      addressRegion: SITE_LOCATION.region,
      addressCountry: SITE_LOCATION.country,
    },
    areaServed: [
      'Worldwide',
      'Thailand',
      'United Kingdom',
      'United Arab Emirates',
    ],
    knowsAbout: [
      'Social media management',
      'Search engine optimization',
      'Generative engine optimization',
      'Digital marketing',
      'Video editing',
      'Software development',
      'Next.js development',
    ],
  },
  {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: 'en',
    publisher: { '@id': ORGANIZATION_ID },
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${dmSans.variable} ${caveat.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-blush selection:text-on-blush overflow-x-hidden"
      >
        <JsonLd graph={SITE_GRAPH} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:border-2 focus:border-ink focus:bg-ochre focus:text-on-ochre"
        >
          Skip to content
        </a>
        <div className="min-h-screen flex flex-col">
          <HideOnDashboard>
            <SiteHeader />
          </HideOnDashboard>
          <main id="main-content" className="flex-1 flex flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <HideOnDashboard>
            <SiteFooter />
          </HideOnDashboard>
        </div>
        <HideOnDashboard>
          <GoogleTag />
        </HideOnDashboard>
      </body>
    </html>
  );
}
