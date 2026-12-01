import type { StaticImageData } from 'next/image';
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
      src: StaticImageData;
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
  breakdown: {
    challenge: string;
    execution: string[];
    results: { label: string; value: string }[];
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'koda-coffee',
    slug: 'koda-coffee',
    seoTitle: 'Koda Coffee Case Study: 4.2x Organic Reach | SPPEEDY™',
    seoDescription:
      'How founder-narrated docu-reels and rebuilt local SEO pages gave Koda Coffee 4.2x organic reach and doubled cafe foot traffic in 90 days.',
    client: 'Koda Coffee',
    shortTitle: 'Koda Coffee — 4.2x Reach',
    shortSummary:
      'Short-form docu-reels and local SEO overhaul that doubled cafe foot traffic in 90 days.',
    headline: 'KODA COFFEE — 4.2X ORGANIC REACH',
    summary:
      'Replaced static latte photos with founder-narrated 30-second docu-reels and rebuilt local search pages for three neighborhood cafes.',
    servicesLabel: 'SMM · Video Editing · SEO',
    tags: ['smm', 'video', 'seo'],
    primaryService: 'SMM',
    metric: '+320% reach',
    timeframe: '90-day sprint',
    visual: {
      kind: 'photo',
      src: caseKoda,
      alt: 'Iced coffee cup being filmed for Koda Coffee social reels',
    },
    variant: 'default',
    tilt: '-rotate-1',
    hasPaperclip: true,
    breakdown: {
      challenge:
        'Koda Coffee had three bustling neighborhood cafes, yet their social feed read like a stock catalog and their neighborhood location pages ranked on page 3.',
      execution: [
        'Shot 24 founder-narrated 30-second roasting and morning prep docu-reels in two studio mornings.',
        'Edited kinetic handwritten captions and natural espresso sound design for 72% average 3-second retention.',
        'Rebuilt local landing pages with structured LocalBusiness JSON-LD schema and neighborhood menu guides.',
      ],
      results: [
        { label: 'Organic Reach', value: '4.2x (+320%)' },
        { label: 'Cafe Foot Traffic', value: '2.0x in 90d' },
        { label: 'Local Map Pack', value: 'Top 3 zips' },
      ],
    },
  },
  {
    id: 'veloce-bikes',
    slug: 'veloce-bikes',
    seoTitle: 'Veloce Bikes Case Study: +185% ROAS | SPPEEDY™',
    seoDescription:
      'How 12 handheld commuter ad hooks on Meta and TikTok lifted Veloce Bikes’ return on ad spend by 185% and cut cost-per-order by 41%.',
    client: 'Veloce Bikes',
    shortTitle: 'Veloce Bikes — +185% ROAS',
    shortSummary:
      'Rebuilt ad creative from scratch with UGC hooks and cut cost-per-order by 41%.',
    headline: 'VELOCE BIKES — PAID CREATIVE OVERHAUL',
    summary:
      'Scrapped glossy studio ads for hand-held commuter test-ride hooks on Meta and TikTok, cutting cost-per-order by 41%.',
    servicesLabel: 'Digital Marketing · SMM',
    tags: ['marketing', 'smm'],
    primaryService: 'Digital Marketing',
    metric: '+185% ROAS',
    timeframe: '12 ad hooks tested',
    visual: {
      kind: 'sketchcard',
      kicker: 'Meta Reels · TikTok Spark Ads',
      headline: '+185% ROAS',
      subnote: '41% lower cost-per-order across 12 commuter hooks',
      tone: 'ochre',
    },
    variant: 'blush',
    tilt: 'rotate-1',
    breakdown: {
      challenge:
        'Veloce Bikes was burning ad budget on polished studio turntable clips that commuters scrolled straight past.',
      execution: [
        'Scripted 12 first-person morning commute hooks filmed on handheld cameras in city traffic.',
        'Launched weekly creative split-tests across Meta Reels and TikTok Spark Ads with clean server-side attribution.',
        'Aligned landing page copy directly to each ad angle to eliminate post-click drop-off.',
      ],
      results: [
        { label: 'Return on Ad Spend', value: '+185% ROAS' },
        { label: 'Cost Per Order', value: '-41%' },
        { label: 'Hooks Tested', value: '12 variants' },
      ],
    },
  },
  {
    id: 'nori-health',
    slug: 'nori-health',
    seoTitle: 'Nori Health Case Study: Next.js & SEO | SPPEEDY™',
    seoDescription:
      'How we moved Nori Health’s legacy patient portal to Next.js, reaching a 0.8s largest contentful paint and 64% more organic signups.',
    client: 'Nori Health',
    shortTitle: 'Nori Health — 0.8s Web App',
    shortSummary:
      'Migrated a legacy portal to custom Next.js, lifting organic signups by 64%.',
    headline: 'NORI HEALTH — CUSTOM WEB APP & SEO',
    summary:
      'Rebuilt a sluggish legacy patient portal on Next.js with structured schema markup, lifting organic signups by 64%.',
    servicesLabel: 'Software Dev · SEO',
    tags: ['dev', 'seo'],
    primaryService: 'Software Dev',
    metric: '0.8s load time',
    timeframe: '6-week build',
    visual: {
      kind: 'sketchcard',
      kicker: 'Next.js App Router · Technical Schema',
      headline: '0.8S LCP',
      subnote: '+64% organic patient signups post-migration',
      tone: 'blush',
    },
    variant: 'periwinkle',
    tilt: 'rotate-1',
    breakdown: {
      challenge:
        'Nori Health’s legacy single-page app took 4.9 seconds to become interactive and blocked search crawlers from indexing condition guides.',
      execution: [
        'Migrated the marketing and intake portal to server-rendered Next.js App Router with edge caching.',
        'Trimmed client JavaScript bundle by 68% and implemented MedicalWebPage + FAQ schema clusters.',
        'Redesigned the appointment intake into a 3-step accessible flow with instant validation.',
      ],
      results: [
        { label: 'Largest Contentful Paint', value: '0.8s' },
        { label: 'Organic Signups', value: '+64%' },
        { label: 'Delivery Timeline', value: '6 weeks' },
      ],
    },
  },
  {
    id: 'milo-roasters',
    slug: 'milo-roasters',
    seoTitle: 'Milo Roasters Case Study: 1.4M Reel Views | SPPEEDY™',
    seoDescription:
      'How 40+ short-form reels with kinetic captions earned Milo Roasters 1.4M organic views in 60 days and tripled subscription box sales.',
    client: 'Milo Roasters',
    shortTitle: 'Milo Roasters — 1.4M Views',
    shortSummary:
      'Edited 40+ snappy behind-the-roaster reels with kinetic captions, tripling subscription boxes.',
    headline: 'MILO ROASTERS — SHORT-FORM ENGINE',
    summary:
      'Edited 40+ snappy behind-the-roaster reels with hand-drawn kinetic captions, driving a 3x spike in subscription boxes.',
    servicesLabel: 'Video Editing · SMM',
    tags: ['video', 'smm'],
    primaryService: 'Video Editing',
    metric: '1.4M reel views',
    timeframe: '40+ reels shipped',
    visual: {
      kind: 'photo',
      src: studioEditing,
      alt: 'Video editor cutting behind-the-scenes short-form reels on dual studio monitors',
    },
    variant: 'default',
    tilt: '-rotate-1',
    hasStar: true,
    breakdown: {
      challenge:
        'Milo Roasters had hours of raw roastery footage sitting on hard drives with zero consistent publishing cadence.',
      execution: [
        'Built a custom Sppeedy kinetic caption template with tactile audio cues and rhythm cuts every 1.8 seconds.',
        'Packaged 40+ vertical reels across Instagram, TikTok, and YouTube Shorts with punchy story arcs.',
        'Connected top-performing organic clips straight into retargeting funnels for roast subscriptions.',
      ],
      results: [
        { label: 'Organic Reel Views', value: '1.4M in 60d' },
        { label: 'Subscription Boxes', value: '3.0x lift' },
        { label: 'Total Edits Shipped', value: '40+ reels' },
      ],
    },
  },
];

export interface BlogArticle {
  id: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  featured?: boolean;
  topic: ('smm' | 'seo' | 'video' | 'dev')[];
  categoryLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  visual: VisualSlot;
  variant: 'default' | 'blush' | 'periwinkle';
  tilt: string;
  content: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'hand-drawn-brands',
    slug: 'why-hand-drawn-brands-win-in-an-ai-feed',
    seoTitle: 'Why Hand-Drawn Brands Win in an AI Feed | SPPEEDY™',
    seoDescription:
      'When every feed looks like the same template, rough edges, handwritten notes and human pacing become a brand’s sharpest social media edge.',
    featured: true,
    topic: ['smm'],
    categoryLabel: 'Featured Essay · SMM',
    readTime: '5 min read',
    title: 'WHY HAND-DRAWN BRANDS WIN IN AN AI FEED',
    excerpt:
      'When every brand feed looks like the same sterile template, rough edges, handwritten margin notes, and human pacing become your sharpest competitive edge.',
    author: 'Daria Novak',
    authorRole: 'Creative & SMM Lead',
    visual: {
      kind: 'photo',
      src: servicesCenter,
      alt: 'Hand-drawn studio mascot holding a sketchbook pencil with botanical ink doodles',
    },
    variant: 'blush',
    tilt: '-rotate-1',
    content: [
      'Scroll any industry feed for thirty seconds and you will spot the exact same layout repeated twenty times: hyper-glossy 3D blobs, sterile sans-serif promises, and robotic captions that sound like they came off an assembly line.',
      'Paradoxically, the cheaper polished automation gets, the more valuable visible human craft becomes. When a prospective customer sees a torn-paper photo, a genuine margin note scribbled by the founder, or a handheld clip where someone actually laughs mid-sentence, their thumb stops.',
      'At Sppeedy, we design every social calendar around three rules: show the hands doing the work, leave the rough draft lines visible when they tell a better story, and write like a real person replying to a friend rather than a corporate bulletin.',
      'Across our last twelve client sprints, raw behind-the-scenes posts with handwritten callouts outperformed polished studio carousels by 3.4x in saves and shares—because people share things that feel alive.',
    ],
  },
  {
    id: 'three-second-hook',
    slug: 'the-3-second-hook-formula-for-reels',
    seoTitle: 'The 3-Second Hook Formula for Reels | SPPEEDY™',
    seoDescription:
      'How to open short-form videos with visual pattern interrupts and tight on-screen headlines instead of talking-head intros viewers swipe past.',
    topic: ['smm', 'video'],
    categoryLabel: 'SMM · Video',
    readTime: '4 min read',
    title: 'THE 3-SECOND HOOK FORMULA FOR REELS',
    excerpt:
      'How we open client short-form videos with visual pattern interrupts instead of scripted talking-head intros.',
    author: 'Tomasz Kowalski',
    authorRole: 'Head of Video',
    visual: {
      kind: 'photo',
      src: studioDesk,
      alt: 'Sketching social media storyboards on paper at the studio desk',
    },
    variant: 'default',
    tilt: 'rotate-1',
    content: [
      'Never start a short-form reel with "Hey guys, today we are going to talk about..." By frame 45, half your audience has already swiped away.',
      'Instead, we pair an immediate visual action—pouring espresso over ice, sketching a wire on paper, opening a laptop to a live metric—with a crisp 6-word tension headline on screen before the first cut.',
      'Audio leads visual by two frames. When the sound of a marker squeaking or a bike bell lands a split-second before the scene shift, viewers subconsciously lock in for the payoff.',
    ],
  },
  {
    id: 'technical-seo-checklist',
    slug: 'technical-seo-checklist-before-launch',
    seoTitle: 'Technical SEO Checklist Before Launch | SPPEEDY™',
    seoDescription:
      'The canonical tag, XML sitemap, JSON-LD schema and Core Web Vitals checks we run before any client website or web app goes live.',
    topic: ['seo'],
    categoryLabel: 'SEO · Architecture',
    readTime: '6 min read',
    title: 'TECHNICAL SEO CHECKLIST BEFORE LAUNCH',
    excerpt:
      'Canonical tags, schema JSON-LD, and Core Web Vitals checks we run before pushing any client web app live.',
    author: 'Leo Vance',
    authorRole: 'SEO & Growth Director',
    visual: {
      kind: 'sketchcard',
      kicker: '14-Point Launch Gate',
      headline: 'SCHEMA + CWV',
      subnote: 'canonicals, JSON-LD & zero orphan pages',
      tone: 'ochre',
    },
    variant: 'periwinkle',
    tilt: '-rotate-1',
    content: [
      'Beautiful sites lose months of organic momentum when staging noindex headers leak into production or canonical URLs point to trailing-slash duplicates.',
      'Before any Sppeedy site ships, our engineering and search leads run a 14-point launch gate: clean XML sitemaps, strict canonical tags, OpenGraph verification, Organization and FAQ JSON-LD validation, and sub-second LCP on mobile throttling.',
      'Pair clean technical hygiene with tightly interlinked topic clusters and your marketing team stops fighting uphill against crawl budget waste.',
    ],
  },
  {
    id: 'cutting-for-retention',
    slug: 'cutting-for-retention-without-chaos',
    seoTitle: 'Video Editing for Retention Without Chaos | SPPEEDY™',
    seoDescription:
      'Why sound design, story contrast and clean pacing beat flashy transitions when you want viewers to keep watching past the 30-second mark.',
    topic: ['video'],
    categoryLabel: 'Video Editing',
    readTime: '5 min read',
    title: 'CUTTING FOR RETENTION WITHOUT CHAOS',
    excerpt:
      'Why sound design and pacing beats flashy transitions when you want viewers to watch past the 30-second mark.',
    author: 'Tomasz Kowalski',
    authorRole: 'Head of Video',
    visual: {
      kind: 'photo',
      src: studioEditing,
      alt: 'Video editor cutting timeline on dual monitors',
    },
    variant: 'default',
    tilt: '-rotate-1',
    content: [
      'Whiz-bang zoom transitions every 0.8 seconds do not create retention—they create viewer fatigue.',
      'Real pacing comes from story contrast: alternate tight macro B-roll with wide breathing shots, cut dead air between sentences cleanly, and layer subtle room tone underneath voiceovers so every cut feels intentional rather than jarring.',
    ],
  },
  {
    id: 'pages-under-one-second',
    slug: 'keeping-interactive-pages-under-1-second',
    seoTitle: 'Keeping Web Pages Under 1 Second | SPPEEDY™',
    seoDescription:
      'The bundle trimming, image sizing, server component and CSS animation patterns our developers use to keep marketing sites fast.',
    topic: ['dev'],
    categoryLabel: 'Software Dev',
    readTime: '4 min read',
    title: 'KEEPING INTERACTIVE PAGES UNDER 1 SECOND',
    excerpt:
      'Practical bundle trimming, image sizing, and zero-bloat CSS patterns our dev bench uses on every marketing site.',
    author: 'Priya Nair',
    authorRole: 'Lead Software Engineer',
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
      'Speed is a creative choice as much as an engineering one. Every third-party tracker, bloated animation library, and unoptimized hero banner taxes conversion.',
      'We keep server components default, push interactive islands strictly to the leaves, self-host or preload display fonts, and animate exclusively compositor properties (transform and opacity). The result is tactile punch without frame drops.',
    ],
  },
];

export const STUDIO_LEADS = [
  {
    name: 'Daria Novak',
    role: 'Creative & SMM Lead',
    bgClass: 'bg-light-secondary-container text-light-on-secondary-container',
  },
  {
    name: 'Tomasz Kowalski',
    role: 'Head of Video',
    bgClass: 'bg-light-surface-container-lowest text-light-on-surface',
  },
  {
    name: 'Priya Nair',
    role: 'Lead Software Engineer',
    bgClass: 'bg-blush text-on-blush',
  },
  {
    name: 'Leo Vance',
    role: 'SEO & Growth Director',
    bgClass: 'bg-light-surface-container-lowest text-light-on-surface',
  },
];
