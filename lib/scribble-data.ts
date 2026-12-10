import type { StaticImageData } from 'next/image';
import type { ArticleAuthor } from '@/lib/author-types';
import {
  estimateReadTime,
  type ArticleBlock,
  type ArticleSource,
} from '@/lib/article-content';
import heroDoodle from '@/src/assets/images/hero_doodle_characters_1796138840657.jpg';
import servicesCenter from '@/src/assets/images/services_center_doodle_1796138840851.jpg';
import studioDesk from '@/src/assets/images/studio_collage_desk_1796138842513.jpg';
import studioEditing from '@/src/assets/images/studio_collage_editing_1796138843069.jpg';
import caseKoda from '@/src/assets/images/case_koda_coffee_1796138844058.jpg';
import contactMail from '@/src/assets/images/contact_mail_doodle_1796138843754.jpg';

export const STUDIO_IMAGES = {
  heroDoodle,
  servicesCenter,
  studioDesk,
  studioEditing,
  caseKoda,
  contactMail,
} as const;

/**
 * Date the site and all of its current content go live (UTC). Every entry
 * below points at this one constant, so moving the launch is a one-line edit.
 * New articles and case studies should set their own `publishedAt`.
 */
export const SITE_LAUNCH_DATE = '2026-12-03T00:00:00Z';

export type ServiceOption =
  | 'SMM'
  | 'Digital Marketing'
  | 'Video Editing'
  | 'Software Dev'
  | 'SEO';

export const SERVICE_OPTIONS: ServiceOption[] = [
  'SMM',
  'Digital Marketing',
  'Video Editing',
  'Software Dev',
  'SEO',
];

export type VisualSlot =
  | {
      kind: 'photo';
      /** A bundled image, or an absolute URL for images added from the dashboard. */
      src: StaticImageData | string;
      alt: string;
    }
  | {
      kind: 'sketchcard';
      kicker: string;
      headline: string;
      subnote: string;
      tone: 'ochre' | 'periwinkle' | 'blush';
    };

export interface CaseStudy {
  id: string;
  slug: string;
  /** ISO 8601 date-time the page first went live. */
  publishedAt: string;
  /** ISO 8601 date-time of the last meaningful edit; defaults to publishedAt. */
  updatedAt?: string;
  seoTitle: string;
  seoDescription: string;
  client: string;
  headline: string;
  shortTitle: string;
  shortSummary: string;
  summary: string;
  servicesLabel: string;
  tags: ('smm' | 'marketing' | 'video' | 'dev' | 'seo')[];
  primaryService: ServiceOption;
  metric: string;
  timeframe: string;
  visual: VisualSlot;
  variant: 'default' | 'blush' | 'periwinkle';
  tilt: string;
  hasPaperclip?: boolean;
  hasStar?: boolean;
  /** Disclosure shown under the title, e.g. that this is our own product. */
  note?: string;
  /** Public proof the reader can check for themselves. */
  links?: { label: string; url: string }[];
  /** Public demo account for trying a dashboard. Never put a real login here. */
  demoLogin?: { label: string; email: string; password: string };
  breakdown: {
    challenge: string;
    execution: string[];
    results: { label: string; value: string }[];
  };
}

// Add only real, client-approved work here. Clearly label any concept project.
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'instacreator',
    slug: 'instacreator-creator-campaign-marketplace',
    publishedAt: '2026-12-10T00:00:00Z',
    seoTitle: 'InstaCreator Case Study: Next.js Marketplace | SPPEEDY™',
    seoDescription:
      'How we built InstaCreator, our own Next.js marketplace where creators apply to brand campaigns and brands review content, with three dashboards.',
    client: 'InstaCreator',
    headline: 'INSTACREATOR — CREATOR & BRAND CAMPAIGN MARKETPLACE',
    shortTitle: 'InstaCreator — Campaign Marketplace',
    shortSummary:
      'Our own Next.js marketplace connecting creators with brand campaigns, with three role-based dashboards.',
    summary:
      'InstaCreator is a marketplace we built where creators browse and apply to brand campaigns, submit content for review and track their applications, while brands and admins manage campaigns, approvals, plans and transactions.',
    servicesLabel: 'Software Dev · Next.js',
    tags: ['dev'],
    primaryService: 'Software Dev',
    metric: '3 role dashboards',
    timeframe: 'Mar–Jun 2026',
    visual: {
      kind: 'sketchcard',
      kicker: 'Next.js · TypeScript · MongoDB',
      headline: 'CREATORS × BRANDS',
      subnote: 'creator, brand & admin dashboards in one app',
      tone: 'periwinkle',
    },
    variant: 'periwinkle',
    tilt: 'rotate-1',
    note: 'InstaCreator is our own product, not client work. It is in beta, so the figures below describe what we built, not business results. We do not publish traffic or revenue numbers for it.',
    links: [
      { label: 'Live beta: instacreator.vercel.app', url: 'https://instacreator.vercel.app' },
      {
        label: 'Source code on GitHub',
        url: 'https://github.com/Adarshsingh7/brandfolio-beta',
      },
    ],
    breakdown: {
      challenge:
        'We set ourselves one brief: put the whole creator-campaign cycle in one place. A brand posts a campaign, creators apply, the brand approves, the creator submits content, and the brand reviews it. That meant three different experiences (creator, brand and admin), limits that depend on a brand’s plan, and sign-up that works with an email code or a Google account.',
      execution: [
        'Built the app in Next.js 16 (App Router), React 19 and TypeScript, with Tailwind CSS v4 and shadcn/ui components, and deployed it on Vercel.',
        'Modeled users, creators, brands, campaigns, applications, subscription plans, add-ons and transactions in MongoDB with Mongoose, and validated forms with Zod.',
        'Added sign-in with NextAuth.js: email and password, or Google. New accounts verify with a six-digit code sent by email that expires after 10 minutes.',
        'Built separate creator, brand and admin areas. Creators browse campaigns, apply, submit content and track their applications. Brands run campaigns and review content. Admins manage users, plans, add-ons and transactions.',
        'Added plan limits for campaigns, selected creators, applications per month and submissions per creator, plus logic that closes campaigns past their deadline and emails pending applicants.',
      ],
      results: [
        { label: 'User roles', value: '3 (creator, brand, admin)' },
        { label: 'Build period', value: 'Mar–Jun 2026' },
        { label: 'Source code', value: 'Public on GitHub' },
      ],
    },
  },
  {
    id: 'food-court',
    slug: 'redux-plaza-food-court-ordering-app',
    publishedAt: '2026-12-10T00:00:00Z',
    seoTitle: 'Redux Plaza Case Study: Food Court Ordering App | SPPEEDY™',
    seoDescription:
      'How we built Redux Plaza, our own React and Redux food ordering app for companies with several food courts, with order tracking and an admin dashboard.',
    client: 'Redux Plaza (Food Court)',
    headline: 'REDUX PLAZA — FOOD COURT ORDERING APP',
    shortTitle: 'Redux Plaza — Food Court Ordering',
    shortSummary:
      'Our own React and Redux app for ordering food and groceries from company food courts, with an admin side.',
    summary:
      'Redux Plaza is a food ordering app we built for companies with several food courts. Customers browse the menu, fill a cart, place an order and follow its status, while admins manage items, orders, users and sales.',
    servicesLabel: 'Software Dev · React',
    tags: ['dev'],
    primaryService: 'Software Dev',
    metric: 'Customer + admin apps',
    timeframe: 'Aug 2024–May 2025',
    visual: {
      kind: 'sketchcard',
      kicker: 'React · Redux · TypeScript',
      headline: 'ORDER FROM THE FOOD COURT',
      subnote: 'menu, cart, order tracking & admin in one app',
      tone: 'ochre',
    },
    variant: 'default',
    tilt: '-rotate-1',
    note: 'Redux Plaza (the food-court project) is our own product, not client work. We do not publish order, traffic or revenue numbers for it, so the figures below describe what we built, not business results.',
    links: [
      {
        label: 'Live menu: restro.sppeedy.com',
        url: 'https://restro.sppeedy.com/menu/6b1a6b051dfda2f49ff3e8a4',
      },
      {
        label: 'Admin dashboard: dashboard-restro.sppeedy.com',
        url: 'https://dashboard-restro.sppeedy.com/dashboard/',
      },
      {
        label: 'Source code on GitHub',
        url: 'https://github.com/Adarshsingh7/food-court',
      },
    ],
    demoLogin: {
      label: 'Demo account for the admin dashboard',
      email: 'owner@pizzahub.test',
      password: 'PizzaHub@123',
    },
    breakdown: {
      challenge:
        'Companies with more than one food court have no single place for staff to order. We wanted one app where a customer can browse food and groceries, order and change the delivery location, and where an admin can see every order and update its status, all on a phone as easily as on a desktop.',
      execution: [
        'Built the front end in React 18 and TypeScript with Vite, styled with Tailwind CSS and Material UI, and deployed it on Vercel.',
        'Kept the cart and session state in Redux Toolkit, and used TanStack Query for menu, order and user data fetched over the API.',
        'Built the customer flow: a browsable menu, a cart, checkout with a delivery location, order history and order status.',
        'Built the admin side: add and edit food and grocery items, view and update every order, see registered users, and view sales filtered by date in a data table.',
        'Added order confirmation and status emails with EmailJS, protected routes for signed-in users and admins, and a responsive layout for phones and tablets.',
      ],
      results: [
        { label: 'Apps in one', value: '2 (customer, admin)' },
        { label: 'Build period', value: 'Aug 2024–May 2025' },
        { label: 'Source code', value: 'Public on GitHub' },
      ],
    },
  },
];

export interface BlogArticle {
  id: string;
  slug: string;
  /** ISO 8601 date-time the article first went live. */
  publishedAt: string;
  /** ISO 8601 date-time of the last meaningful edit; defaults to publishedAt. */
  updatedAt?: string;
  seoTitle: string;
  seoDescription: string;
  featured?: boolean;
  topic: ('smm' | 'seo' | 'video' | 'dev')[];
  categoryLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  visual: VisualSlot;
  variant: 'default' | 'blush' | 'periwinkle';
  tilt: string;
  content: ArticleBlock[];
  /** Pages the article's facts come from, listed under "Sources". */
  sources?: ArticleSource[];
  /** Extra SEO / GEO fields, filled for articles written in the dashboard. */
  keywords?: string[];
  /** Short answer-first bullets shown at the top (good for AI answer engines). */
  keyTakeaways?: string[];
  faqs?: { question: string; answer: string }[];
  /** Plain-text byline, used only when no author profile is attached. */
  author?: string;
  /** Slug of an author profile created in the dashboard, for articles written in code. */
  authorSlug?: string;
  /** Resolved author profile, filled in by getAllArticles(). Never set by hand. */
  authors?: ArticleAuthor[];
  /** Shown in the "Start here" sections. Lower importantOrder comes first. */
  important?: boolean;
  importantOrder?: number;
  /** Absolute URL used for Open Graph / JSON-LD images. */
  imageUrl?: string;
  canonicalUrl?: string;
  noindex?: boolean;
}

/** Read time is calculated from the content, so it is not stored per article. */
type BlogArticleInput = Omit<BlogArticle, 'readTime'>;

/** Date the figures in the articles below were last checked against their sources. */
const SOURCES_CHECKED_AT = '2026-12-02T00:00:00Z';

const source = (
  label: string,
  publisher: string,
  url: string
): ArticleSource => ({ label, publisher, url, accessedAt: SOURCES_CHECKED_AT });

const SOURCES = {
  yougov: source(
    'Trust in the Age of Generative AI (2026 report)',
    'YouGov and Meltwater',
    'https://commercial.yougov.com/rs/464-VHH-988/images/WP_2026_06_Meltwater_Trust_in_the_Age_of_Generative_AI.pdf'
  ),
  youtubeRetention: source(
    'Measure key moments for audience retention',
    'YouTube Help',
    'https://support.google.com/youtube/answer/9314415'
  ),
  googleCanonical: source(
    'What is URL canonicalization',
    'Google Search Central',
    'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls'
  ),
  googleSitemapOverview: source(
    'Learn about sitemaps',
    'Google Search Central',
    'https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview'
  ),
  googleSitemapBuild: source(
    'Build and submit a sitemap',
    'Google Search Central',
    'https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap'
  ),
  googleStructuredData: source(
    'Intro to structured data markup in Google Search',
    'Google Search Central',
    'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data'
  ),
  googleNoindex: source(
    'Block Search indexing with noindex',
    'Google Search Central',
    'https://developers.google.com/search/docs/crawling-indexing/block-indexing'
  ),
  webVitals: source('Web Vitals', 'web.dev', 'https://web.dev/articles/vitals'),
  optimizeLcp: source(
    'Optimize Largest Contentful Paint',
    'web.dev',
    'https://web.dev/articles/optimize-lcp'
  ),
  almanac: source(
    'Web Almanac 2025: Performance',
    'HTTP Archive',
    'https://almanac.httparchive.org/en/2025/performance'
  ),
  nextComponents: source(
    'Server and Client Components',
    'Next.js documentation',
    'https://nextjs.org/docs/app/getting-started/server-and-client-components'
  ),
  nextImages: source(
    'Image Optimization',
    'Next.js documentation',
    'https://nextjs.org/docs/app/getting-started/images'
  ),
  nextFonts: source(
    'Font Optimization',
    'Next.js documentation',
    'https://nextjs.org/docs/app/getting-started/fonts'
  ),
};

const BLOG_ARTICLE_INPUT: BlogArticleInput[] = [
  {
    id: 'hand-drawn-brands',
    slug: 'why-hand-drawn-brands-win-in-an-ai-feed',
    authorSlug: 'shraddha',
    publishedAt: SITE_LAUNCH_DATE,
    seoTitle: 'Why Hand-Drawn Brands Win in an AI Feed | SPPEEDY™',
    seoDescription:
      'When every feed looks like the same template, rough edges, handwritten notes and human pacing become a brand’s sharpest social media edge.',
    featured: true,
    topic: ['smm'],
    categoryLabel: 'Featured Essay · SMM',
    title: 'WHY HAND-DRAWN BRANDS WIN IN AN AI FEED',
    excerpt:
      'When every brand feed looks like the same sterile template, rough edges, handwritten margin notes, and human pacing become your sharpest competitive edge.',
    visual: {
      kind: 'photo',
      src: servicesCenter,
      alt: 'Hand-drawn studio mascot holding a sketchbook pencil with botanical ink doodles',
    },
    variant: 'blush',
    tilt: '-rotate-1',
    content: [
      {
        type: 'p',
        text: 'Scroll any industry feed for thirty seconds and you will spot the exact same layout repeated twenty times: hyper-glossy 3D blobs, sterile sans-serif promises, and robotic captions that sound like they came off an assembly line.',
      },
      {
        type: 'p',
        text: 'Paradoxically, the cheaper polished automation gets, the more valuable visible human craft becomes. When a prospective customer sees a torn-paper photo, a genuine margin note scribbled by the founder, or a handheld clip where someone actually laughs mid-sentence, their thumb stops.',
      },
      { type: 'h2', text: 'What audiences say about AI-made content' },
      {
        type: 'p',
        text: `A [YouGov and Meltwater survey](${SOURCES.yougov.url}) of 9,869 adults in seven countries, fielded from 26 February to 5 March 2026, found that trust in brands stays closely tied to human involvement. Acceptance of AI also depends on where it is used: 53% for the entertainment industry, against 28% for influencer marketing and 21% for news.`,
      },
      {
        type: 'table',
        headers: ['Finding', 'Share of respondents'],
        rows: [
          ['Trust would fall if AI replaced human creators entirely', '49%'],
          ['Would trust a brand less if its content were AI-generated', '32%'],
          ['Would trust a brand more in that case', '15%'],
          ['Say it is important that brands disclose AI-generated content', '86%'],
          ['Say brand trust falls when AI use is not disclosed', '59%'],
          ['Say brand trust falls when AI use feels misleading', '63%'],
          ['Trust would fall if AI wrote about sensitive topics such as news, health or politics', '45%'],
        ],
        caption: `Source: [YouGov and Meltwater, Trust in the Age of Generative AI](${SOURCES.yougov.url}), 2026. Markets: Australia, Canada, France, Germany, Singapore, the UK and the US. Figures are the report’s averages across markets.`,
      },
      { type: 'h2', text: 'What the survey does not show' },
      {
        type: 'p',
        text: 'The survey asks about AI-generated content in general. It does not test hand-drawn artwork, so the link between a visibly human style and trust is our reading of the data, not a measured result. Test it with your own audience before you build a campaign around it.',
      },
      { type: 'h2', text: 'Three rules for a human-looking feed' },
      {
        type: 'ol',
        items: [
          'Show the hands doing the work: sketches, edits, packing tables, the real process.',
          'Leave the rough draft lines visible when they tell a better story than a clean version would.',
          'Write like a real person replying to a friend rather than a corporate bulletin.',
        ],
      },
      { type: 'h2', text: 'If you do use AI tools' },
      {
        type: 'ul',
        items: [
          'Say so plainly where it matters. 86% of respondents call disclosure important.',
          'Never use it to suggest something that is not true. 63% say trust falls when AI use feels misleading.',
          'Keep a named human behind sensitive topics. 45% say trust would fall if AI created that content.',
        ],
      },
    ],
    sources: [SOURCES.yougov],
  },
  {
    id: 'three-second-hook',
    slug: 'the-3-second-hook-formula-for-reels',
    authorSlug: 'ankit-pal',
    publishedAt: SITE_LAUNCH_DATE,
    seoTitle: 'The 3-Second Hook Formula for Reels | SPPEEDY™',
    seoDescription:
      'How to open short-form videos with visual pattern interrupts and tight on-screen headlines instead of talking-head intros viewers swipe past.',
    topic: ['smm', 'video'],
    categoryLabel: 'SMM · Video',
    title: 'THE 3-SECOND HOOK FORMULA FOR REELS',
    excerpt:
      'How to open short-form videos with visual pattern interrupts instead of scripted talking-head intros.',
    visual: {
      kind: 'photo',
      src: studioDesk,
      alt: 'Sketching social media storyboards on paper at the studio desk',
    },
    variant: 'default',
    tilt: 'rotate-1',
    content: [
      {
        type: 'p',
        text: 'Never start a short-form reel with "Hey guys, today we are going to talk about..." Viewers can swipe away before you reach the point.',
      },
      {
        type: 'p',
        text: 'Instead, pair an immediate visual action, such as pouring espresso over ice, sketching a wire on paper or opening a laptop to a live metric, with a crisp six-word tension headline on screen before the first cut.',
      },
      { type: 'h2', text: 'Is three seconds a real rule?' },
      {
        type: 'p',
        text: `We could not find a platform that publishes a universal three-second rule, so we treat it as a testing target, not a law. What YouTube does publish is a retention report that shows how much of your audience is still watching after the first 30 seconds (it calls this “Intro”). [YouTube Help](${SOURCES.youtubeRetention.url}) suggests experimenting with that opening and moving your most compelling content earlier, because audiences typically shrink over a video’s length.`,
      },
      { type: 'h2', text: 'A hook you can test' },
      {
        type: 'ol',
        items: [
          'Open on a visible action in the first frame, not on a greeting.',
          'Put a short on-screen headline up before the first cut. We aim for about six words.',
          'Let a sound cue, such as a marker squeak or a bike bell, land a split-second before the scene shift. This is an editing habit of ours, not a published benchmark.',
        ],
      },
      { type: 'h2', text: 'How to tell whether the hook worked' },
      {
        type: 'table',
        headers: ['Retention graph shows', 'What YouTube says it means', 'What we would try'],
        rows: [
          ['A flat line', 'Viewers watch from start to finish.', 'Keep the structure and reuse it.'],
          ['A gradual decline', 'Viewers are gradually losing interest.', 'Tighten the middle and cut dead air.'],
          ['A spike', 'More viewers are watching, rewatching or sharing that part.', 'Move that moment earlier.'],
          ['A dip', 'Viewers are skipping or leaving at that point.', 'Rework or cut that section.'],
        ],
        caption: `Source: [YouTube Help, Measure key moments for audience retention](${SOURCES.youtubeRetention.url}). The last column is our advice, not YouTube’s.`,
      },
      { type: 'h3', text: 'Limits of the report' },
      {
        type: 'ul',
        items: [
          'It is available per video in YouTube Analytics, and data typically takes one to two days to process.',
          'Key moments are only highlighted for videos that are at least 60 seconds long and have at least 100 views.',
        ],
      },
    ],
    sources: [SOURCES.youtubeRetention],
  },
  {
    id: 'technical-seo-checklist',
    slug: 'technical-seo-checklist-before-launch',
    authorSlug: 'shobhit-yadav',
    publishedAt: SITE_LAUNCH_DATE,
    seoTitle: 'Technical SEO Checklist Before Launch | SPPEEDY™',
    seoDescription:
      'The canonical tag, XML sitemap, JSON-LD schema and Core Web Vitals checks to run before a website or web app goes live.',
    topic: ['seo'],
    categoryLabel: 'SEO · Architecture',
    title: 'TECHNICAL SEO CHECKLIST BEFORE LAUNCH',
    excerpt:
      'Canonical tags, schema JSON-LD, and Core Web Vitals checks to run before pushing a web app live.',
    visual: {
      kind: 'sketchcard',
      kicker: 'Launch Checklist',
      headline: 'SCHEMA + CWV',
      subnote: 'canonicals, JSON-LD & zero orphan pages',
      tone: 'ochre',
    },
    variant: 'periwinkle',
    tilt: '-rotate-1',
    content: [
      {
        type: 'p',
        text: 'Beautiful sites lose months of organic momentum when staging noindex headers leak into production or canonical URLs point to trailing-slash duplicates.',
      },
      { type: 'h2', text: 'The pre-launch checklist' },
      {
        type: 'table',
        headers: ['Check', 'What to do', 'Why it matters'],
        rows: [
          [
            'Canonical URLs',
            'Give every page an absolute, self-referencing canonical tag, and link internally to the canonical URL.',
            `Google lists [redirects, rel=canonical and sitemap inclusion](${SOURCES.googleCanonical.url}) as ways to signal your preferred URL. If you specify none, it chooses one itself.`,
          ],
          [
            'Noindex',
            'Remove any staging noindex tag before launch. Never block a page in robots.txt if you need Google to see its noindex.',
            `If robots.txt blocks the page, [Google never sees the noindex](${SOURCES.googleNoindex.url}) and the page can still appear in results if it is linked.`,
          ],
          [
            'XML sitemap',
            'List canonical URLs only, as absolute UTF-8 URLs. Stay under 50,000 URLs and 50 MB uncompressed per file, and submit it in Search Console or robots.txt.',
            `These limits come from Google’s [sitemap guide](${SOURCES.googleSitemapBuild.url}), which also says lastmod is only used when it is consistently accurate.`,
          ],
          [
            'Structured data',
            'Add JSON-LD that matches what is visible on the page. Test it with the Rich Results Test, then watch the Search Console reports.',
            `Google [recommends JSON-LD](${SOURCES.googleStructuredData.url}) and says markup must describe content users can see.`,
          ],
          [
            'Core Web Vitals',
            'Meet the “good” targets for LCP, INP and CLS on both mobile and desktop.',
            `Pages are assessed at the 75th percentile of loads. See [web.dev](${SOURCES.webVitals.url}).`,
          ],
        ],
      },
      { type: 'h2', text: 'Canonicals in detail' },
      {
        type: 'ul',
        items: [
          `Google lists the methods from strongest to weakest: permanent redirects, rel="canonical" annotations, then sitemap inclusion. See [Google’s canonicalization guide](${SOURCES.googleCanonical.url}).`,
          'Use absolute URLs, not relative ones, and keep every method pointing at the same URL.',
          'Do not use noindex to choose between two versions of a page on your own site, and do not use robots.txt for canonicalization.',
        ],
      },
      { type: 'h2', text: 'Do you need a sitemap?' },
      {
        type: 'p',
        text: `Not always. [Google says](${SOURCES.googleSitemapOverview.url}) a small, well-linked site of roughly 500 pages or fewer may not need one. Sitemaps help most on large sites, new sites with few external links, and sites with lots of video, image or news content. A sitemap does not guarantee crawling or indexing, and leaving a URL out does not block it.`,
      },
      { type: 'h2', text: 'Core Web Vitals targets' },
      {
        type: 'table',
        headers: ['Metric', 'What it measures', '“Good” threshold'],
        rows: [
          ['Largest Contentful Paint (LCP)', 'Loading: when the main content becomes visible', '2.5 seconds or less'],
          ['Interaction to Next Paint (INP)', 'Interactivity: how quickly the page responds', '200 milliseconds or less'],
          ['Cumulative Layout Shift (CLS)', 'Visual stability: unexpected layout movement', '0.1 or less'],
        ],
        caption: `Source: [web.dev, Web Vitals](${SOURCES.webVitals.url}), last updated 31 October 2024. A page passes when all three metrics meet their targets at the 75th percentile.`,
      },
      { type: 'h2', text: 'Link your pages together' },
      {
        type: 'p',
        text: 'Pair clean technical hygiene with well-linked topic clusters so crawlers and readers can find your important pages from other pages on your site.',
      },
    ],
    sources: [
      SOURCES.googleCanonical,
      SOURCES.googleNoindex,
      SOURCES.googleSitemapOverview,
      SOURCES.googleSitemapBuild,
      SOURCES.googleStructuredData,
      SOURCES.webVitals,
    ],
  },
  {
    id: 'cutting-for-retention',
    slug: 'cutting-for-retention-without-chaos',
    authorSlug: 'shraddha',
    publishedAt: SITE_LAUNCH_DATE,
    seoTitle: 'Video Editing for Retention Without Chaos | SPPEEDY™',
    seoDescription:
      'Why sound design, story contrast and clean pacing beat flashy transitions when you want viewers to keep watching past the 30-second mark.',
    topic: ['video'],
    categoryLabel: 'Video Editing',
    title: 'CUTTING FOR RETENTION WITHOUT CHAOS',
    excerpt:
      'Why sound design and pacing beats flashy transitions when you want viewers to watch past the 30-second mark.',
    visual: {
      kind: 'photo',
      src: studioEditing,
      alt: 'Video editor cutting timeline on dual monitors',
    },
    variant: 'default',
    tilt: '-rotate-1',
    content: [
      {
        type: 'p',
        text: 'In our view, a flashy zoom transition every second or so does not create retention. It creates viewer fatigue.',
      },
      { type: 'h2', text: 'Pacing comes from contrast' },
      {
        type: 'p',
        text: 'These are our editing habits, not platform rules:',
      },
      {
        type: 'ul',
        items: [
          'Alternate tight macro B-roll with wide breathing shots.',
          'Cut dead air between sentences cleanly.',
          'Layer subtle room tone underneath voiceovers so every cut feels intentional rather than jarring.',
        ],
      },
      { type: 'h2', text: 'Read the retention report before you recut' },
      {
        type: 'p',
        text: `Opinions about pacing are easy to find. Your own audience data is better. YouTube’s [audience retention report](${SOURCES.youtubeRetention.url}) shows which moments held attention and which lost it.`,
      },
      {
        type: 'table',
        headers: ['In YouTube Analytics', 'What it tells you', 'How to use it'],
        rows: [
          [
            'Intro',
            'The share of your audience still watching after the first 30 seconds.',
            'Experiment with your opening, and make the thumbnail and title match what the video delivers.',
          ],
          [
            'Top moments',
            'Points where almost no one dropped off.',
            'Move compelling content earlier, because audiences typically decrease over a video’s length.',
          ],
          [
            'Spikes and dips',
            'Spikes mean viewers are watching, rewatching or sharing. Dips mean they are skipping or leaving.',
            'Study the cuts and sound around each one, then repeat what worked.',
          ],
        ],
        caption: `Source: [YouTube Help, Measure key moments for audience retention](${SOURCES.youtubeRetention.url}). The last column paraphrases YouTube’s suggestions.`,
      },
      {
        type: 'p',
        text: 'We do not quote a fixed cutting rate, because the right rhythm depends on the story and the audience. Test one change at a time and let the graph decide.',
      },
    ],
    sources: [SOURCES.youtubeRetention],
  },
  {
    id: 'pages-under-one-second',
    slug: 'keeping-interactive-pages-under-1-second',
    authorSlug: 'ankit-pal',
    publishedAt: SITE_LAUNCH_DATE,
    seoTitle: 'Keeping Web Pages Under 1 Second | SPPEEDY™',
    seoDescription:
      'The bundle trimming, image sizing, server component and CSS animation patterns that help keep marketing sites fast.',
    topic: ['dev'],
    categoryLabel: 'Software Dev',
    title: 'KEEPING INTERACTIVE PAGES UNDER 1 SECOND',
    excerpt:
      'Practical bundle trimming, image sizing, and zero-bloat CSS patterns for fast marketing sites.',
    visual: {
      kind: 'sketchcard',
      kicker: 'Performance Engineering',
      headline: '< 1.0S FCP',
      subnote: 'server components first · compositor animations',
      tone: 'periwinkle',
    },
    variant: 'default',
    tilt: 'rotate-1',
    content: [
      {
        type: 'p',
        text: 'Speed is a creative choice as much as an engineering one. Every third-party tracker, bloated animation library, and unoptimized hero banner makes a page slower to use.',
      },
      { type: 'h2', text: 'Where the web stands' },
      {
        type: 'p',
        text: `The [HTTP Archive’s Web Almanac](${SOURCES.almanac.url}) measures real-world performance each year. On mobile, fewer than half of websites pass all three Core Web Vitals.`,
      },
      {
        type: 'table',
        headers: ['Mobile measure', 'Websites rated “good” in 2025'],
        rows: [
          ['All three Core Web Vitals', '48% (44% in 2024, 36% in 2023)'],
          ['Largest Contentful Paint', '62%'],
          ['Interaction to Next Paint', '77%'],
          ['Time to First Byte', '44%'],
        ],
        caption: `Source: [HTTP Archive, Web Almanac 2025: Performance](${SOURCES.almanac.url}), based mainly on a July 2025 crawl and Chrome UX Report data. On desktop, 56% of websites passed all three.`,
      },
      { type: 'h2', text: 'Our target versus Google’s' },
      {
        type: 'ul',
        items: [
          `Google’s “good” threshold for Largest Contentful Paint is 2.5 seconds or less for at least 75% of visits. Above 4.0 seconds counts as poor. See [web.dev](${SOURCES.optimizeLcp.url}).`,
          'Loading in under one second is our stretch target for marketing sites. It is not a Google requirement.',
        ],
      },
      { type: 'h2', text: 'Fix Largest Contentful Paint in order' },
      {
        type: 'p',
        text: `This is the order [web.dev recommends](${SOURCES.optimizeLcp.url}):`,
      },
      {
        type: 'ol',
        items: [
          'Eliminate resource load delay: make sure the main image or text can be found in the initial HTML, and use preload or fetchpriority="high" where needed.',
          'Eliminate element render delay: avoid render-blocking CSS and scripts in the head, and prefer server rendering or prerendering.',
          'Reduce resource load duration: use smaller, modern image formats, a CDN and caching.',
          'Reduce time to first byte.',
        ],
      },
      {
        type: 'p',
        text: 'web.dev also warns never to lazy-load the Largest Contentful Paint image, and to give high fetch priority to only one or two images.',
      },
      { type: 'h2', text: 'Patterns we use in Next.js' },
      {
        type: 'ul',
        items: [
          `Keep components on the server by default and add "use client" only to small interactive leaves. [Next.js recommends](${SOURCES.nextComponents.url}) this to keep the JavaScript sent to the browser small.`,
          `Import images through next/image. [Next.js documents](${SOURCES.nextImages.url}) that static imports supply width and height, which prevents layout shift. Remote images need dimensions set by hand.`,
          `Load fonts with next/font. It [self-hosts fonts](${SOURCES.nextFonts.url}) on your own domain, so the browser makes no requests to Google, and avoids layout shift.`,
          'Animate only transform and opacity so motion stays smooth. This one is our own practice rather than a documented requirement.',
        ],
      },
    ],
    sources: [
      SOURCES.almanac,
      SOURCES.optimizeLcp,
      SOURCES.nextComponents,
      SOURCES.nextImages,
      SOURCES.nextFonts,
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = BLOG_ARTICLE_INPUT.map(
  (article) => ({ ...article, readTime: estimateReadTime(article.content) })
);
