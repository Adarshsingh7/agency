import type { Metadata } from 'next';
import { Anton, Caveat, DM_Sans } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { PageTransition } from '@/components/PageTransition';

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

export const metadata: Metadata = {
  title: 'SCRIBBLE™ — Hand-Drawn Digital Creative Agency',
  description:
    'Full-service creative & engineering studio specializing in SMM, Digital Marketing, Video Editing, Software Development, and Technical SEO.',
  openGraph: {
    title: 'SCRIBBLE™ — Hand-Drawn Digital Creative Agency',
    description:
      'Full-service creative & engineering studio specializing in SMM, Digital Marketing, Video Editing, Software Development, and Technical SEO.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SCRIBBLE™ — Hand-Drawn Digital Creative Agency',
    description:
      'Full-service creative & engineering studio specializing in SMM, Digital Marketing, Video Editing, Software Development, and Technical SEO.',
  },
};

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
        <div className="min-h-screen flex flex-col">
          <SiteHeader />
          <main className="flex-1 flex flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
