export type ServiceSlug =
  | 'seo'
  | 'smm'
  | 'video-editing'
  | 'web-development'
  | 'digital-marketing';

export interface ServicePageData {
  slug: ServiceSlug;
  path: `/services/${ServiceSlug}`;
  navLabel: string;
  title: string;
  description: string;
  kicker: string;
  eyebrowRight: string;
  h1: string;
  subheadline: string;
  heroSummary: string;
  serviceName: string;
  serviceType: string;
  contactServiceParam: string;
  ctaLabel: string;
  accent: 'blush' | 'periwinkle' | 'ochre';
  tldrHeading: string;
  tldr: string;
  metrics: { label: string; value: string; note: string }[];
  table: {
    heading: string;
    subtitle: string;
    headers: string[];
    rows: string[][];
  };
  deliverables: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'seo',
    path: '/services/seo',
    navLabel: 'Technical SEO & GEO',
    title: 'Technical SEO, Next.js Speed & GEO Studio | SPPEEDY™',
    description:
      'Technical SEO audits, Core Web Vitals optimization, structured data, and Generative Engine Optimization (GEO) for Next.js and SaaS brands worldwide.',
    kicker: '01 · Search & AI Citation Engine',
    eyebrowRight: 'Core Web Vitals · Schema · GEO ✦',
    h1: 'TECHNICAL SEO & GEO',
    subheadline: 'rank on Google and get cited by AI answer engines',
    heroSummary:
      'We fix crawl bottlenecks, Core Web Vitals, and schema graphs—and structure your pages so Google, ChatGPT Search, Perplexity, and Gemini cite your brand directly.',
    serviceName: 'Technical SEO & Generative Engine Optimization (GEO)',
    serviceType: 'Search Engine Optimization',
    contactServiceParam: 'SEO',
    ctaLabel: 'Book SEO Audit',
    accent: 'periwinkle',
    tldrHeading: 'Quick Answer (TL;DR)',
    tldr: 'SPPEEDY™ delivers technical SEO and GEO retainers for startups, SaaS, and e-commerce brands worldwide. Every engagement targets green Core Web Vitals (LCP under 2.5s, CLS under 0.1), complete JSON-LD entity graphs, clean crawl architecture, and answer-first content built for both Google Search and LLM citations.',
    metrics: [
      { label: 'LCP Target', value: '< 2.5s', note: 'Largest Contentful Paint' },
      { label: 'INP Target', value: '< 200ms', note: 'Interaction to Next Paint' },
      { label: 'CLS Target', value: '< 0.1', note: 'Cumulative Layout Shift' },
      { label: 'AI Readiness', value: '100%', note: 'llms.txt + JSON-LD Graph' },
    ],
    table: {
      heading: 'What Ships in Every SEO & GEO Sprint',
      subtitle: 'Concrete technical and content deliverables—zero fluff.',
      headers: ['Workstream', 'Deliverables', 'Outcome'],
      rows: [
        [
          'Technical Crawl & Indexing',
          'XML sitemaps, robots.txt AI rules, canonicals, redirect & 404 cleanup',
          'Zero wasted crawl budget and clean indexation',
        ],
        [
          'Core Web Vitals & Next.js Speed',
          'Image/font optimization, bundle splitting, SSR/ISR caching',
          'Faster page loads and higher mobile conversion',
        ],
        [
          'Structured Data & Entity Graph',
          'Organization, Service, FAQPage, BreadcrumbList, and Article JSON-LD',
          'Rich search snippets and unambiguous brand entities',
        ],
        [
          'GEO & Topic Clusters',
          'TL;DR answer boxes, comparison tables, llms.txt & llms-full.txt',
          'Higher citation share in ChatGPT, Perplexity & Google AI',
        ],
      ],
    },
    deliverables: [
      'Full technical crawl & indexation audit',
      'Core Web Vitals & Next.js performance fixes',
      'Complete JSON-LD schema implementation',
      'llms.txt & AI crawler configuration',
      'Topic cluster & comparison-table content briefs',
      'Monthly ranking, CTR & AI-visibility reporting',
    ],
    faqs: [
      {
        question: 'What is Generative Engine Optimization (GEO)?',
        answer:
          'GEO structures your site—using answer-first TL;DR summaries, comparison tables, llms.txt endpoints, and clean JSON-LD—so AI answer engines like ChatGPT Search, Perplexity, and Google AI Overviews can accurately read and cite your brand.',
      },
      {
        question: 'Do you work directly inside Next.js and React codebases?',
        answer:
          'Yes. Because we are both an engineering and SEO studio, we can implement metadata, canonicals, sitemaps, schema, and Core Web Vitals fixes directly in your Next.js, React, or headless CMS repo.',
      },
      {
        question: 'How long before technical SEO changes show results?',
        answer:
          'Crawl, indexing, and Core Web Vitals improvements typically reflect in Search Console within 2 to 6 weeks, while competitive keyword and topic-cluster gains compound over 3 to 6 months.',
      },
      {
        question: 'Do you serve clients outside India?',
        answer:
          'Yes. We work remotely with startups, D2C brands, and B2B teams across Thailand, the UK, the UAE, Singapore, Australia, and worldwide.',
      },
    ],
  },
  {
    slug: 'smm',
    path: '/services/smm',
    navLabel: 'Social Media (SMM)',
    title: 'Social Media Management & Short-Form Growth | SPPEEDY™',
    description:
      'Personality-driven social media management, Reels, TikTok, and YouTube Shorts production for startups and D2C brands worldwide.',
    kicker: '02 · Short-Form & Community Engine',
    eyebrowRight: 'Reels · TikTok · Shorts · Community ✦',
    h1: 'SOCIAL MEDIA MANAGEMENT',
    subheadline: 'feeds people actually follow and share',
    heroSummary:
      'We run your entire short-form and social engine—scripting, editing, scheduling, and daily community replies—so your brand sounds unmistakably human across Instagram, TikTok, YouTube Shorts, and LinkedIn.',
    serviceName: 'Social Media Management & Short-Form Growth',
    serviceType: 'Social Media Marketing',
    contactServiceParam: 'SMM',
    ctaLabel: 'Book SMM Sprint',
    accent: 'blush',
    tldrHeading: 'Quick Answer (TL;DR)',
    tldr: 'SPPEEDY™ builds and manages end-to-end social media engines for D2C brands, hospitality, SaaS, and founders worldwide. We handle content strategy, hook scripting, short-form video editing for Instagram Reels, TikTok, and YouTube Shorts, publishing calendars, and community management on budget-friendly monthly retainers.',
    metrics: [
      { label: 'Platforms', value: 'IG · TT · YT', note: 'Reels, TikTok, Shorts & LinkedIn' },
      { label: 'Turnaround', value: '48–72h', note: 'From raw clips to ready-to-post' },
      { label: 'Hook Focus', value: 'First 3s', note: 'Retention-scripted openings' },
      { label: 'Replies', value: '24/7', note: 'Active community & DM touchpoints' },
    ],
    table: {
      heading: 'Platform Breakdown & Monthly Cadence',
      subtitle: 'Tailored formats for each feed—never lazy cross-posting.',
      headers: ['Channel', 'Primary Formats', 'Monthly Cadence'],
      rows: [
        [
          'Instagram',
          'Reels, carousels, Stories & founder margin-note posts',
          '12–20 Reels/carousels + Stories',
        ],
        [
          'TikTok',
          'Native hook-driven clips, trend remixes & TikTok Shop angles',
          '12–20 short-form videos',
        ],
        [
          'YouTube Shorts',
          'High-retention vertical cuts linked to long-form or product',
          '8–16 Shorts per month',
        ],
        [
          'LinkedIn',
          'Founder playbooks, product teardowns & visual carousels',
          '8–12 posts per month',
        ],
      ],
    },
    deliverables: [
      'Monthly content calendar & hook scripts',
      'Platform-native Reels, TikTok & Shorts editing',
      'Carousel & static graphic design',
      'Caption copywriting & hashtag/SEO tagging',
      'Community comment & DM management',
      'Monthly retention & reach breakdown',
    ],
    faqs: [
      {
        question: 'Do you film on-site or work with remote footage?',
        answer:
          'We work remotely with brands worldwide. We send you a simple shot list or Loom brief—your team records raw clips on a phone or camera, uploads them to a shared folder, and we handle scripting, editing, motion, and publishing.',
      },
      {
        question: 'Can you manage TikTok Shop and Instagram Reels together?',
        answer:
          'Yes. We adapt aspect ratios, safe zones, captions, and hooks per platform so each post feels native to TikTok, Instagram Reels, and YouTube Shorts.',
      },
      {
        question: 'How do you keep our brand from sounding generic or AI-written?',
        answer:
          'Every script and caption is written by humans around your real founder voice, customer questions, and behind-the-scenes proof—never copy-pasted AI templates.',
      },
      {
        question: 'Can we bundle SMM with paid ads or video editing?',
        answer:
          'Yes. Most clients pair SMM with Digital Marketing so winning organic Reels immediately become paid ad creatives.',
      },
    ],
  },
  {
    slug: 'video-editing',
    path: '/services/video-editing',
    navLabel: 'Retention Video Editing',
    title: 'Retention Video Editing for YouTube, Reels & TikTok | SPPEEDY™',
    description:
      '60fps retention video editing, motion typography, sound design, and color grading for YouTube creators, SaaS, and D2C brands worldwide.',
    kicker: '03 · Retention & Motion Post-Production',
    eyebrowRight: '60fps · Motion Type · Sound Design ✦',
    h1: 'RETENTION VIDEO EDITING',
    subheadline: 'cuts engineered to hold attention past the 3-second mark',
    heroSummary:
      'Dead air kills watch time. We edit short-form Reels, TikToks, Shorts, and YouTube videos with tight 3-second visual hooks, kinetic typography, layered SFX, and clean color grading.',
    serviceName: 'Retention Video Editing & Motion Post-Production',
    serviceType: 'Video Editing',
    contactServiceParam: 'Video Editing',
    ctaLabel: 'Book Video Sprint',
    accent: 'ochre',
    tldrHeading: 'Quick Answer (TL;DR)',
    tldr: 'SPPEEDY™ provides remote retention video editing for YouTube channels, founders, and D2C brands worldwide. Our 60fps post-production workflow pairs 3-second hook restructuring, custom motion graphics, punchy sound design, and color grading with fast 48-hour short-form turnarounds.',
    metrics: [
      { label: 'Frame Rate', value: '60fps', note: 'Crisp motion & kinetic type' },
      { label: 'Short-Form', value: '48h', note: 'Typical edit turnaround' },
      { label: 'Long-Form', value: '3–5d', note: 'YouTube & product demos' },
      { label: 'Hook Audit', value: '0–3s', note: 'Pattern-interrupt openings' },
    ],
    table: {
      heading: 'Before vs. After Retention Structure',
      subtitle: 'How we turn raw talking-head or product clips into high-retention edits.',
      headers: ['Segment', 'Raw Footage Issue', 'SPPEEDY™ Edit Upgrade'],
      rows: [
        [
          '0:00 – 0:03 (Hook)',
          'Slow intro, throat clearing, static framing',
          'Immediate payoff visual, kinetic headline & audio riser',
        ],
        [
          '0:03 – 0:20 (Pacing)',
          'Long pauses and repetitive angles',
          'J-cuts/L-cuts, B-roll overlays, punch-in reframes every 2–4s',
        ],
        [
          'Audio & Captions',
          'Flat room mic and generic auto-captions',
          'EQ/compression, whoosh/foley SFX, custom styled subtitles',
        ],
        [
          'Ending & CTA',
          'Abrupt sign-off or drop-off',
          'Loopable transition or crisp visual call-to-action',
        ],
      ],
    },
    deliverables: [
      '3-second hook restructuring & pacing pass',
      '60fps motion typography & custom callouts',
      'Sound design, risers, SFX & music mixing',
      'Color correction & brand-matched grade',
      'Safe-zone checked exports (9:16, 16:9, 1:1)',
      'Up to 2 revision rounds included per edit',
    ],
    faqs: [
      {
        question: 'What types of videos do you edit?',
        answer:
          'We edit Instagram Reels, TikToks, YouTube Shorts, talking-head YouTube essays, SaaS product demos, founder explainers, and paid social UGC/ad creatives.',
      },
      {
        question: 'How do we send raw footage and receive final exports?',
        answer:
          'You drop raw clips into Google Drive, Frame.io, or Dropbox. We deliver time-stamped review links and final MP4s ready for upload.',
      },
      {
        question: 'Can you match our existing brand fonts and colors?',
        answer:
          'Yes. We build a reusable motion template with your exact typefaces, palette, and caption style so every video looks unmistakably yours.',
      },
      {
        question: 'Do you offer per-video pricing or monthly retainers?',
        answer:
          'Both. You can start with a one-off batch of edits or lock in a budget-friendly monthly retainer for steady weekly output.',
      },
    ],
  },
  {
    slug: 'web-development',
    path: '/services/web-development',
    navLabel: 'Next.js & Web Dev',
    title: 'Fast Next.js Websites & Custom Web Apps | SPPEEDY™',
    description:
      'Custom Next.js, React, and PostgreSQL websites and web applications built for speed, SEO, and conversion for startups worldwide.',
    kicker: '04 · Full-Stack Web Engineering',
    eyebrowRight: 'Next.js · React · PostgreSQL · 95+ Lighthouse ✦',
    h1: 'NEXT.JS & WEB DEVELOPMENT',
    subheadline: 'fast websites and custom web apps built to rank and convert',
    heroSummary:
      'Slow templates leak traffic and ad spend. We engineer bespoke Next.js marketing sites, SaaS dashboards, and e-commerce builds with clean TypeScript, PostgreSQL backends, and built-in technical SEO.',
    serviceName: 'Next.js Websites & Custom Software Development',
    serviceType: 'Software Development',
    contactServiceParam: 'Software Dev',
    ctaLabel: 'Scope Web Build',
    accent: 'periwinkle',
    tldrHeading: 'Quick Answer (TL;DR)',
    tldr: 'SPPEEDY™ builds fast, SEO-ready Next.js websites, landing pages, and custom full-stack web apps for startups and businesses worldwide. Our stack centers on Next.js, React, TypeScript, Tailwind CSS, and PostgreSQL—targeting 95+ Lighthouse performance scores, clean accessibility, and zero bloated page builders.',
    metrics: [
      { label: 'Core Stack', value: 'Next.js', note: 'React + TypeScript + App Router' },
      { label: 'Database', value: 'Postgres', note: 'API routes & auth workflows' },
      { label: 'Performance', value: '95+', note: 'Lighthouse speed & SEO target' },
      { label: 'SEO Built-In', value: 'Day 1', note: 'Sitemaps, schema & metadata' },
    ],
    table: {
      heading: 'Tech Stack & Build Standards',
      subtitle: 'Modern, maintainable code you actually own—no proprietary lock-in.',
      headers: ['Layer', 'Technology', 'Why We Use It'],
      rows: [
        [
          'Frontend & SSR',
          'Next.js (App Router), React, TypeScript',
          'Instant server-rendered HTML for users and search crawlers',
        ],
        [
          'Styling & UI',
          'Tailwind CSS, custom design tokens, accessible HTML',
          'Zero-bloat CSS and crisp responsive layouts on every screen',
        ],
        [
          'Backend & Data',
          'Next.js Route Handlers, PostgreSQL, REST APIs',
          'Secure forms, CMS dashboards, and custom business logic',
        ],
        [
          'SEO & Deployment',
          'JSON-LD, dynamic sitemaps, Vercel / Docker / Cloud',
          'Production-ready speed, SSL, and clean Core Web Vitals',
        ],
      ],
    },
    deliverables: [
      'Responsive UI/UX implementation from design or brief',
      'Next.js App Router + TypeScript codebase',
      'PostgreSQL database & API integrations',
      'Technical SEO setup (metadata, sitemap, robots, schema)',
      'Core Web Vitals & image/font optimization',
      'Full Git repository handoff & deployment support',
    ],
    faqs: [
      {
        question: 'Why Next.js instead of WordPress or heavy page builders?',
        answer:
          'Next.js ships pre-rendered HTML with minimal JavaScript, giving you dramatically faster Core Web Vitals, stronger security, and complete design freedom without plugin bloat.',
      },
      {
        question: 'Can you redesign or speed up an existing site?',
        answer:
          'Yes. We regularly migrate slow marketing sites to Next.js or audit and refactor existing React/Next.js apps to fix Lighthouse and SEO bottlenecks.',
      },
      {
        question: 'Do we own the source code after launch?',
        answer:
          '100%. Upon project completion, the full repository and deployment setup belong to you.',
      },
      {
        question: 'Can you build custom dashboards or internal tools too?',
        answer:
          'Yes. Beyond marketing sites, we build authenticated admin dashboards, booking flows, and custom SaaS MVPs backed by PostgreSQL.',
      },
    ],
  },
  {
    slug: 'digital-marketing',
    path: '/services/digital-marketing',
    navLabel: 'Paid Ads & Funnels',
    title: 'Paid Social & Google Search Funnels for D2C & Startups | SPPEEDY™',
    description:
      'Meta, TikTok, and Google Search ad campaigns with weekly creative testing and clean conversion tracking for D2C brands and startups worldwide.',
    kicker: '05 · Paid Acquisition & Testing',
    eyebrowRight: 'Meta · TikTok · Google Search · Tracking ✦',
    h1: 'DIGITAL MARKETING & PAID FUNNELS',
    subheadline: 'weekly creative testing backed by clean conversion tracking',
    heroSummary:
      'Boosting posts without tracking burns budget. We structure Meta, TikTok, and Google Search funnels with server-side/pixel tracking, fresh weekly ad creatives, and transparent ROAS/CPL reporting.',
    serviceName: 'Digital Marketing & Paid Acquisition Funnels',
    serviceType: 'Digital Marketing',
    contactServiceParam: 'Digital Marketing',
    ctaLabel: 'Launch Ad Sprint',
    accent: 'blush',
    tldrHeading: 'Quick Answer (TL;DR)',
    tldr: 'SPPEEDY™ runs paid acquisition funnels on Meta, TikTok, and Google Search for D2C brands, local services, and startups worldwide. Every retainer combines clean conversion tracking (GA4, Meta Pixel/CAPI, Google Tag Manager), high-intent landing page alignment, and weekly creative testing to lower acquisition costs.',
    metrics: [
      { label: 'Channels', value: 'Meta · Google', note: 'Plus TikTok & YouTube Ads' },
      { label: 'Creative Loop', value: 'Weekly', note: 'New hooks & visual angles' },
      { label: 'Tracking', value: 'GA4 + CAPI', note: 'Verified conversion events' },
      { label: 'Reporting', value: 'Clear', note: 'Plain-English weekly numbers' },
    ],
    table: {
      heading: 'Weekly Creative Testing & Funnel Cadence',
      subtitle: 'Creative is the biggest lever in modern paid social—we treat it like a system.',
      headers: ['Phase', 'Focus', 'Deliverables'],
      rows: [
        [
          'Week 1 · Foundation',
          'Tracking & Funnel Audit',
          'GA4, Pixel/CAPI verification, UTM structure, landing page check',
        ],
        [
          'Week 2 · Launch',
          'Core Campaigns & Angles',
          '3–5 ad creative variations (UGC, problem/solution, social proof)',
        ],
        [
          'Week 3 · Iterate',
          'Hook & Audience Testing',
          'Pause losers, scale winning hooks, test fresh 3-second openings',
        ],
        [
          'Week 4 · Compound',
          'Retargeting & Reporting',
          'Retargeting offers, CPA/ROAS review, next month’s creative roadmap',
        ],
      ],
    },
    deliverables: [
      'Meta, TikTok & Google Search campaign setup',
      'GA4, Tag Manager & Pixel/CAPI conversion tracking',
      'Weekly ad creative scripting & editing',
      'Landing page CRO & message-match review',
      'A/B testing of hooks, copy & audiences',
      'Weekly performance & spend efficiency summary',
    ],
    faqs: [
      {
        question: 'Do you produce the ad creatives as well as manage the campaigns?',
        answer:
          'Yes. Because our video editors and performance marketers sit on the same team, we script, edit, and iterate ad creatives every week without waiting on an external vendor.',
      },
      {
        question: 'What ad spend budget do we need to start?',
        answer:
          'We work with budget-friendly retainers tailored to startups and growing D2C brands, and we help you allocate ad spend across the highest-intent channels first.',
      },
      {
        question: 'How do you measure success?',
        answer:
          'We track real business outcomes—qualified leads, cost per acquisition (CPA), and return on ad spend (ROAS)—never vanity impressions.',
      },
      {
        question: 'Can you fix our landing page if it converts poorly?',
        answer:
          'Yes. We can audit your current landing page or build a fast Next.js landing page tailored to your ad traffic.',
      },
    ],
  },
];

export function getServicePageBySlug(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}
