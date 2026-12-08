export type RegionSlug = 'thailand' | 'uk' | 'uae';

export interface RegionPageData {
  slug: RegionSlug;
  path: `/regions/${RegionSlug}`;
  countryName: string;
  navLabel: string;
  title: string;
  description: string;
  kicker: string;
  eyebrowRight: string;
  h1: string;
  subheadline: string;
  heroSummary: string;
  accent: 'ochre' | 'blush' | 'periwinkle';
  tldr: string;
  highlights: { label: string; value: string; note: string }[];
  table: {
    heading: string;
    subtitle: string;
    headers: string[];
    rows: string[][];
  };
  priorities: { title: string; detail: string; href: string }[];
  faqs: { question: string; answer: string }[];
}

/*
 * Copy rules for these pages: we work remotely from Kanpur, India, and are
 * looking for our first clients in each market. Say what we offer and how we
 * work; never imply existing local clients, a local office, or facts about
 * competitors we cannot back up. Add real client results here once we have them.
 */
export const REGION_PAGES: RegionPageData[] = [
  {
    slug: 'thailand',
    path: '/regions/thailand',
    countryName: 'Thailand',
    navLabel: 'Thailand',
    title: 'SEO, TikTok & Web Studio for Thailand Brands | SPPEEDY™',
    description:
      'Remote studio offering English-language TikTok and Reels content, travel and local SEO, and fast Next.js websites to hospitality, wellness, F&B and D2C brands in Thailand.',
    kicker: 'Thailand · Bangkok · Phuket · Chiang Mai',
    eyebrowRight: 'India is 1.5h behind Thailand · English-language work ✦',
    h1: 'GROWTH & DEV FOR THAILAND',
    subheadline: 'TikTok, Reels, travel SEO & fast websites, delivered remotely from India',
    heroSummary:
      'For English-speaking founders, boutique resorts, wellness studios, F&B concepts and D2C brands in Thailand that want short-form social content, technical SEO and fast websites from one remote team.',
    accent: 'ochre',
    tldr: 'SPPEEDY™ is a remote creative and engineering studio based in Kanpur, India. We offer Thailand-based hospitality, wellness, F&B and D2C brands English-language TikTok, Instagram Reels and YouTube Shorts content, local and travel SEO, and Next.js websites. India is 1.5 hours behind Thailand, so most of the working day overlaps. We work in English only, quote per project and reply within 24 hours.',
    highlights: [
      { label: 'Time Difference', value: '1.5h', note: 'India is 1.5 hours behind Thailand' },
      { label: 'Language', value: 'English', note: 'We do not write in Thai' },
      { label: 'Short-Form', value: 'TT · IG · YT', note: 'TikTok, Reels & Shorts' },
      { label: 'Replies', value: '24h', note: '7 days a week' },
    ],
    table: {
      heading: 'What We Offer Thailand Brands',
      subtitle: 'What you need, what we do, and how it works remotely.',
      headers: ['You need', 'What we do', 'How it works remotely'],
      rows: [
        [
          'Short-form video',
          'Hook scripting and editing for TikTok, Reels and Shorts',
          'You film on your phone or camera and upload the clips; we send back finished edits',
        ],
        [
          'Search and travel SEO',
          'Technical SEO, structured data and fast mobile pages',
          'We work in your website code or CMS with the access you give us',
        ],
        [
          'English copy for tourists and expats',
          'Captions, landing pages and ad copy in English',
          'You review drafts and approve them before anything goes live',
        ],
        [
          'Quick communication',
          'Replies within 24 hours, 7 days a week',
          'Email, WhatsApp or Slack, whichever you prefer',
        ],
      ],
    },
    priorities: [
      {
        title: 'TikTok & Instagram Reels Content',
        detail:
          'Hook-led short-form video for cafes, resorts, spas and D2C products, scripted and edited for discovery.',
        href: '/services/smm',
      },
      {
        title: 'Hospitality & Local Discovery SEO',
        detail:
          'Technical SEO, schema markup and fast mobile pages aimed at searches from tourists and expats.',
        href: '/services/seo',
      },
      {
        title: 'Retention Video Editing',
        detail:
          'Send raw phone or camera clips; receive edited, color-graded videos ready to post. Turnaround is agreed per brief.',
        href: '/services/video-editing',
      },
    ],
    faqs: [
      {
        question: 'How does the time difference with Thailand work?',
        answer:
          'India (IST) is 1.5 hours behind Thailand (ICT). In a normal working day that leaves about 7.5 shared hours for calls, feedback and approvals.',
      },
      {
        question: 'Do you have an office or team in Thailand?',
        answer:
          'No. We work remotely from Kanpur, India. You film locally, or send us your existing footage, and we handle editing, SEO, copy and development online.',
      },
      {
        question: 'Can you create content in Thai?',
        answer:
          'No. We write in English, which suits brands that sell to tourists, expats and international buyers. If you need Thai content, you would need a Thai translator alongside us.',
      },
      {
        question: 'Can we start with just video editing or SEO?',
        answer:
          'Yes. You can start with one service, such as video editing or a technical SEO audit, and add more later.',
      },
    ],
  },
  {
    slug: 'uk',
    path: '/regions/uk',
    countryName: 'United Kingdom',
    navLabel: 'United Kingdom',
    title: 'Remote Next.js, Technical SEO & SMM for UK Brands | SPPEEDY™',
    description:
      'Remote studio offering Next.js web development, technical SEO and social media services to UK startups, SMEs and e-commerce brands, with scope-based pricing.',
    kicker: 'United Kingdom · London · Manchester · Birmingham',
    eyebrowRight: 'India is 4.5–5.5h ahead of the UK · British English ✦',
    h1: 'NEXT.JS, SEO & SMM FOR THE UK',
    subheadline: 'web development, technical SEO and social content, delivered remotely from India',
    heroSummary:
      'For UK startups, SMEs and e-commerce brands that want fast Next.js websites, technical SEO and social content from one remote team, priced per project.',
    accent: 'periwinkle',
    tldr: 'SPPEEDY™ is a remote creative and engineering studio based in Kanpur, India. We offer UK startups, SMEs and e-commerce brands Next.js websites, technical SEO and social media content, quoted per project. India is 5.5 hours ahead of the UK in winter (GMT) and 4.5 hours ahead in summer (BST), so our day starts before yours and we share about 3.5 to 4.5 working hours. We write in British English and reply within 24 hours, 7 days a week.',
    highlights: [
      { label: 'Time Difference', value: '4.5–5.5h', note: 'India is ahead of the UK' },
      { label: 'Shared Hours', value: '3.5–4.5h', note: 'Your morning, our afternoon' },
      { label: 'Core Focus', value: 'Next.js + SEO', note: 'Speed & structured data' },
      { label: 'Pricing', value: 'Per project', note: 'Scope-based quotes' },
    ],
    table: {
      heading: 'What We Offer UK Brands',
      subtitle: 'What you need, what we do, and how it works remotely.',
      headers: ['You need', 'What we do', 'How it works remotely'],
      rows: [
        [
          'A clear budget',
          'Scope-based quotes and optional monthly retainers',
          'You get a written scope and price before work starts',
        ],
        [
          'A fast website',
          'Custom Next.js, React and TypeScript builds',
          'You own the code and hosting accounts from day one',
        ],
        [
          'Search visibility',
          'Technical SEO, Core Web Vitals and schema built into the code',
          'Web development and SEO come from the same team',
        ],
        [
          'Steady progress',
          'Work done during our day, ready for your morning',
          'Email or Slack updates, with replies within 24 hours',
        ],
      ],
    },
    priorities: [
      {
        title: 'Custom Next.js Websites & Web Apps',
        detail:
          'Rebuild slow WordPress or Webflow sites in Next.js, with Core Web Vitals as a target from the start.',
        href: '/services/web-development',
      },
      {
        title: 'Technical SEO for UK Search',
        detail:
          'Fix crawlability, Core Web Vitals and structured data so search engines and AI answer tools can read your site.',
        href: '/services/seo',
      },
      {
        title: 'LinkedIn, Meta Ads & Short-Form Social',
        detail:
          'Founder LinkedIn content, Reels and Shorts, and paid social testing for UK B2B and D2C buyers.',
        href: '/services/digital-marketing',
      },
    ],
    faqs: [
      {
        question: 'How does the India–UK time difference work in practice?',
        answer:
          'India is 5.5 hours ahead of the UK in winter and 4.5 hours ahead in summer. With a 9-to-6 day on both sides, we share about 3.5 to 4.5 hours, during your morning. Work we finish in our day can be ready when your day starts.',
      },
      {
        question: 'Do you have an office in the UK?',
        answer:
          'No. We work remotely from Kanpur, India, and handle calls, reviews and handovers online.',
      },
      {
        question: 'Do you write in British English?',
        answer:
          'Yes. We use British spelling and tone for UK landing pages, meta tags and social captions.',
      },
      {
        question: 'Can you work alongside our in-house team?',
        answer:
          'Yes. We can work in your Slack, GitHub and Figma alongside your founder, marketing or product lead.',
      },
    ],
  },
  {
    slug: 'uae',
    path: '/regions/uae',
    countryName: 'United Arab Emirates',
    navLabel: 'UAE',
    title: 'Paid Ads, Reels & Web Studio for UAE & Dubai Brands | SPPEEDY™',
    description:
      'Remote studio offering Meta and Google ads, short-form video and fast Next.js landing pages to startups, real estate, clinics and D2C brands in Dubai and Abu Dhabi.',
    kicker: 'UAE · Dubai · Abu Dhabi',
    eyebrowRight: 'India is 1.5h ahead of the UAE · English-language work ✦',
    h1: 'PAID ADS, REELS & WEB FOR UAE',
    subheadline: 'paid ads, short-form video & landing pages, delivered remotely from India',
    heroSummary:
      'For startups, real estate teams, clinics and D2C brands in Dubai and Abu Dhabi that want paid ads, short-form video and fast landing pages from one remote team.',
    accent: 'blush',
    tldr: 'SPPEEDY™ is a remote creative and engineering studio based in Kanpur, India. We offer startups, real estate teams, clinics and D2C brands in the UAE paid social and Google Search campaigns, short-form video and Next.js landing pages. India is 1.5 hours ahead of the UAE, so most of the working day overlaps. We work in English, quote per project and reply within 24 hours, 7 days a week.',
    highlights: [
      { label: 'Time Difference', value: '1.5h', note: 'India is 1.5 hours ahead' },
      { label: 'Language', value: 'English', note: 'We do not write in Arabic' },
      { label: 'Growth Mix', value: 'Ads + Reels', note: 'Weekly creative testing' },
      { label: 'Speed Target', value: '< 2.5s LCP', note: 'Google’s “good” threshold' },
    ],
    table: {
      heading: 'What We Offer UAE Brands',
      subtitle: 'Common needs by sector, and what we would do about them.',
      headers: ['Sector', 'Common need', 'What we do'],
      rows: [
        [
          'Real estate',
          'Ads that stand out and lead forms that load fast',
          'Short-form video ads and fast Next.js lead-capture pages',
        ],
        [
          'Clinics & wellness',
          'Reliable tracking of which ads bring enquiries',
          'GA4 and Meta Conversions API setup, plus weekly ad testing',
        ],
        [
          'D2C & e-commerce',
          'A steady supply of new ad creatives',
          'Regular video edits and landing page improvements',
        ],
        [
          'Startups',
          'A launch-ready website on a short timeline',
          'Next.js builds with SEO basics set up from the start',
        ],
      ],
    },
    priorities: [
      {
        title: 'Meta, TikTok & Google Search Campaigns',
        detail:
          'Paid campaigns with Pixel and Conversions API tracking and weekly creative testing, aimed at lowering cost per lead.',
        href: '/services/digital-marketing',
      },
      {
        title: 'Short-Form Video & Ad Creatives',
        detail:
          'Vertical edits, motion typography and sound design for Reels, TikTok and paid ads.',
        href: '/services/video-editing',
      },
      {
        title: 'Next.js Landing Pages',
        detail:
          'Mobile-first pages built to load fast and match each ad’s message, so paid clicks are not wasted.',
        href: '/services/web-development',
      },
    ],
    faqs: [
      {
        question: 'How closely do your working hours align with Dubai (GST)?',
        answer:
          'India (IST) is 1.5 hours ahead of Gulf Standard Time (GST). In a normal working day that leaves about 7.5 shared hours for approvals, ad launches and reviews.',
      },
      {
        question: 'Do you have an office in the UAE?',
        answer:
          'No. We work remotely from Kanpur, India. You or a local videographer film, and we handle editing, campaigns and development online.',
      },
      {
        question: 'Can you handle advertising permits for clinics or real estate?',
        answer:
          'No. Some UAE sectors, such as healthcare and real estate, need approvals for ads. You stay responsible for those; we build the campaigns and creatives around the rules you give us.',
      },
      {
        question: 'Can you build landing pages for our ad campaigns?',
        answer:
          'Yes. We pair paid campaigns with Next.js landing pages, so ad clicks land on fast pages that match the ad.',
      },
    ],
  },
];

export function getRegionPageBySlug(slug: string): RegionPageData | undefined {
  return REGION_PAGES.find((r) => r.slug === slug);
}
