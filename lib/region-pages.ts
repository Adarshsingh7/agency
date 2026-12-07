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

export const REGION_PAGES: RegionPageData[] = [
  {
    slug: 'thailand',
    path: '/regions/thailand',
    countryName: 'Thailand',
    navLabel: 'Thailand',
    title: 'SEO, TikTok & Web Studio for Thailand Brands | SPPEEDY™',
    description:
      'English-first TikTok Shop, Instagram Reels, local & travel SEO, and fast Next.js websites for hospitality, wellness, F&B, and D2C brands in Bangkok, Phuket, and Chiang Mai.',
    kicker: 'Thailand · Bangkok · Phuket · Chiang Mai',
    eyebrowRight: '+1.5h Timezone Overlap · English-First ✦',
    h1: 'GROWTH & DEV FOR THAILAND',
    subheadline: 'TikTok, Reels, travel SEO & fast web builds for Bangkok, Phuket & Chiang Mai',
    heroSummary:
      'Built for English-speaking founders, boutique resorts, wellness studios, F&B concepts, and D2C brands across Thailand—combining short-form social growth with technical SEO and fast Next.js sites.',
    accent: 'ochre',
    tldr: 'SPPEEDY™ partners with hospitality, wellness, F&B, and D2C brands in Bangkok, Phuket, and Chiang Mai on English-first TikTok Shop, Instagram Reels, YouTube Shorts, local/travel SEO, and Next.js web builds. Operating just 1.5 hours behind ICT, we deliver agency-grade creative and engineering at budget-friendly rates with 24-hour replies.',
    highlights: [
      { label: 'Key Hubs', value: 'BKK · HKT · CNX', note: 'Bangkok, Phuket & Chiang Mai' },
      { label: 'Timezone', value: '+1.5h ICT', note: 'Full-day live overlap' },
      { label: 'Short-Form', value: 'TT · IG · YT', note: 'TikTok Shop, Reels & Shorts' },
      { label: 'Turnaround', value: '48h Edits', note: 'Fast English-first delivery' },
    ],
    table: {
      heading: 'Why Thailand Brands Pair With SPPEEDY™',
      subtitle: 'Local-market creative speed without Bangkok agency overhead.',
      headers: ['Dimension', 'Typical Local Retainer', 'SPPEEDY™ Remote Studio'],
      rows: [
        [
          'Short-Form Video & Hooks',
          'Outsourced per-clip editors with slow revisions',
          'In-house 60fps retention editors + hook scripting',
        ],
        [
          'Search & Travel SEO',
          'Basic keyword plugins on slow templates',
          'Next.js speed, Core Web Vitals & structured schema',
        ],
        [
          'English Copy & Positioning',
          'Often translated or stiff for expat/tourist buyers',
          'Native-level English hooks, captions & landing pages',
        ],
        [
          'Communication',
          'Weekday-only account managers',
          'Direct team access with 24h replies, 7 days a week',
        ],
      ],
    },
    priorities: [
      {
        title: 'TikTok Shop & Instagram Reels Engines',
        detail:
          'Hook-driven short-form video for cafes, resorts, spas, and D2C products—scripted and edited for discovery.',
        href: '/services/smm',
      },
      {
        title: 'Hospitality & Local Discovery SEO',
        detail:
          'Technical SEO, schema markup, and fast mobile pages that capture high-intent tourist and expat searches.',
        href: '/services/seo',
      },
      {
        title: 'Retention Video Editing (48h Turnaround)',
        detail:
          'Send raw phone or camera clips from Bangkok or Phuket; receive 60fps, color-graded edits ready to post.',
        href: '/services/video-editing',
      },
    ],
    faqs: [
      {
        question: 'How does timezone collaboration work with teams in Thailand?',
        answer:
          'India (IST) is only 1.5 hours behind Thailand (ICT), so we share virtually the entire workday for live Slack/WhatsApp feedback, calls, and same-day campaign launches.',
      },
      {
        question: 'Do you work with hospitality, wellness, and F&B brands in Phuket and Chiang Mai?',
        answer:
          'Yes. We tailor local SEO, Google/travel discovery, and Reels/TikTok calendars specifically for resorts, restaurants, fitness studios, and D2C brands targeting English-speaking tourists and expats.',
      },
      {
        question: 'Can we start with just video editing or SEO before bundling?',
        answer:
          'Yes. You can start with a single service—such as short-form video editing or a technical SEO sprint—and expand as results compound.',
      },
    ],
  },
  {
    slug: 'uk',
    path: '/regions/uk',
    countryName: 'United Kingdom',
    navLabel: 'United Kingdom',
    title: 'Offshore Next.js, Technical SEO & SMM for UK Brands | SPPEEDY™',
    description:
      'Cost-effective Next.js web development, technical SEO, and social media retainers for UK startups, SMEs, and e-commerce brands in London, Manchester, and Birmingham.',
    kicker: 'United Kingdom · London · Manchester · Birmingham',
    eyebrowRight: 'IST-to-GMT Overlap · UK Search & Meta ✦',
    h1: 'NEXT.JS, SEO & SMM FOR THE UK',
    subheadline: 'senior engineering and creative output without London agency retainers',
    heroSummary:
      'Designed for UK startups, SMEs, and e-commerce brands in London, Manchester, and Birmingham—pairing fast Next.js builds and technical SEO with Meta, LinkedIn, and short-form social growth.',
    accent: 'periwinkle',
    tldr: 'SPPEEDY™ helps UK startups, SMEs, and e-commerce teams ship faster Next.js websites, technical SEO, and social media campaigns at a fraction of domestic UK agency pricing. With 4+ hours of daily IST-to-GMT overlap, UK founders get morning-ready deliverables and responsive Slack/email collaboration 7 days a week.',
    highlights: [
      { label: 'Key Hubs', value: 'LON · MAN · BHX', note: 'London, Manchester & Birmingham' },
      { label: 'GMT Overlap', value: '4.5+ hrs', note: 'Afternoon IST = UK morning' },
      { label: 'Core Focus', value: 'Next.js + SEO', note: '95+ Lighthouse & GEO' },
      { label: 'Value', value: 'Lean Retainer', note: 'No London agency bloat' },
    ],
    table: {
      heading: 'UK Agency vs. SPPEEDY™ Remote Studio',
      subtitle: 'Senior-level execution with transparent, scope-based pricing.',
      headers: ['Area', 'Traditional UK Agency', 'SPPEEDY™ Studio'],
      rows: [
        [
          'Pricing Structure',
          'High fixed retainers + account-manager overhead',
          'Budget-friendly, scope-based quotes & lean retainers',
        ],
        [
          'Web Stack',
          'Heavy WordPress themes or slow page builders',
          'Custom Next.js, React, TypeScript & PostgreSQL',
        ],
        [
          'UK Search & GEO',
          'Separate SEO vendor from web dev team',
          'Technical SEO, Core Web Vitals & schema built into code',
        ],
        [
          'Daily Workflow',
          'Slow ticket queues',
          'Morning-ready UK handoffs + 24h replies all week',
        ],
      ],
    },
    priorities: [
      {
        title: 'Custom Next.js Websites & Web Apps',
        detail:
          'Migrate slow WordPress or Webflow sites to clean Next.js + PostgreSQL builds engineered for 95+ Lighthouse scores.',
        href: '/services/web-development',
      },
      {
        title: 'Technical SEO & UK Search Authority',
        detail:
          'Fix crawlability, Core Web Vitals, and structured data so your brand ranks across UK Google Search and AI engines.',
        href: '/services/seo',
      },
      {
        title: 'LinkedIn, Meta Ads & Short-Form Social',
        detail:
          'Consistent founder LinkedIn content, Reels/Shorts, and paid social testing tuned for UK B2B and D2C buyers.',
        href: '/services/digital-marketing',
      },
    ],
    faqs: [
      {
        question: 'How does the India–UK time difference work in practice?',
        answer:
          'We have 4.5 to 5.5 hours of daily overlap with GMT/BST. Because our team starts earlier, your edits, code pushes, and reports are often waiting in your inbox by 9:00 AM UK time.',
      },
      {
        question: 'Do you handle UK-specific SEO and spelling/tone?',
        answer:
          'Yes. We write in clean British English for UK landing pages, meta tags, and social captions, and structure local/national UK schema.',
      },
      {
        question: 'Can you work alongside our internal UK marketing or product lead?',
        answer:
          'Yes. We regularly plug directly into Slack, GitHub, and Figma alongside UK founders and marketing managers.',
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
      'High-velocity Meta & Google Ads, retention Reels, and fast Next.js websites for Dubai and Abu Dhabi startups, real estate, clinics, and D2C brands.',
    kicker: 'UAE · Dubai · Abu Dhabi',
    eyebrowRight: '+1.5h GST Alignment · High-Velocity Creative ✦',
    h1: 'PAID ADS, REELS & WEB FOR UAE',
    subheadline: 'Dubai & Abu Dhabi speed—retention video, paid funnels & Next.js builds',
    heroSummary:
      'Built for fast-moving startups, real estate teams, aesthetic/medical clinics, and D2C brands in Dubai and Abu Dhabi—combining high-converting paid ads and retention Reels with fast Next.js landing pages.',
    accent: 'blush',
    tldr: 'SPPEEDY™ serves startups, real estate brokerages, clinics, and D2C brands across Dubai and Abu Dhabi with paid social/Google Search funnels, 60fps retention Reels, and high-speed Next.js websites. Aligned within 1.5 hours of Gulf Standard Time (GST), we ship weekly ad creatives and landing pages with 24-hour turnaround support.',
    highlights: [
      { label: 'Key Hubs', value: 'DXB · AUH', note: 'Dubai & Abu Dhabi' },
      { label: 'Timezone', value: '+1.5h GST', note: 'Near-identical workday' },
      { label: 'Growth Mix', value: 'Ads + Reels', note: 'Weekly creative testing' },
      { label: 'Speed', value: '< 2.5s LCP', note: 'Fast mobile landing pages' },
    ],
    table: {
      heading: 'Built for UAE’s High-Velocity Markets',
      subtitle: 'Creative speed + conversion-ready web engineering in one team.',
      headers: ['Vertical', 'Core Bottleneck', 'SPPEEDY™ Solution'],
      rows: [
        [
          'Real Estate & Developments',
          'Generic ad creatives & slow lead forms',
          'Retention Reels + fast Next.js lead-capture pages',
        ],
        [
          'Clinics & Wellness',
          'High Meta/Google CPC with weak tracking',
          'GA4/CAPI tracking + weekly hook testing & local SEO',
        ],
        [
          'D2C & E-Commerce',
          'Ad fatigue after 2 weeks',
          'Continuous 60fps UGC/motion edits & landing page CRO',
        ],
        [
          'SaaS & Startups',
          'Slow agency timelines for MVP launches',
          'Rapid Next.js + PostgreSQL builds with day-1 SEO',
        ],
      ],
    },
    priorities: [
      {
        title: 'Meta, TikTok & Google Search Funnels',
        detail:
          'Full-funnel paid acquisition with clean Pixel/CAPI tracking and weekly creative testing to keep CPL/CPA down.',
        href: '/services/digital-marketing',
      },
      {
        title: '60fps Retention Reels & Ad Creatives',
        detail:
          'Thumb-stopping vertical edits, motion typography, and crisp sound design tailored for Dubai’s competitive feeds.',
        href: '/services/video-editing',
      },
      {
        title: 'High-Converting Next.js Landing Pages',
        detail:
          'Mobile-first, sub-second pages engineered to convert paid UAE traffic instead of leaking clicks.',
        href: '/services/web-development',
      },
    ],
    faqs: [
      {
        question: 'How closely do your working hours align with Dubai (GST)?',
        answer:
          'India (IST) is just 1.5 hours ahead of Gulf Standard Time (GST), giving us virtually a full-day overlap for quick approvals, ad launches, and campaign reviews.',
      },
      {
        question: 'Do you work with UAE real estate, clinics, and D2C brands?',
        answer:
          'Yes. Those are among the strongest fits for our combined stack of retention Reels, paid Meta/Google funnels, and fast Next.js landing pages.',
      },
      {
        question: 'Can you build fast landing pages specifically for our paid ad campaigns?',
        answer:
          'Yes. We pair paid acquisition with custom Next.js landing pages so ad clicks land on fast, message-matched pages.',
      },
    ],
  },
];

export function getRegionPageBySlug(slug: string): RegionPageData | undefined {
  return REGION_PAGES.find((r) => r.slug === slug);
}
