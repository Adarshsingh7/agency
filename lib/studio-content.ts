export interface StudioService {
  anchor: string;
  name: string;
  description: string;
}

export interface StudioFaq {
  question: string;
  answer: string;
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    anchor: 'social-media',
    name: 'Social Media Management',
    description:
      'Content calendars, Reels and TikTok production, community management and creator partnerships.',
  },
  {
    anchor: 'seo-card',
    name: 'Search Engine Optimization',
    description:
      'Technical site audits, Core Web Vitals, topic and content clusters, schema and local SEO.',
  },
  {
    anchor: 'digital-marketing',
    name: 'Digital Marketing',
    description:
      'Meta, TikTok and Google Search campaigns with weekly creative testing and performance tracking.',
  },
  {
    anchor: 'video-editing',
    name: 'Video Editing',
    description:
      'Short-form retention edits, motion typography, sound design and color grading.',
  },
  {
    anchor: 'software-development',
    name: 'Software Development',
    description:
      'Custom web apps, fast marketing sites and e-commerce builds.',
  },
];

export const STUDIO_FAQS: StudioFaq[] = [
  {
    question: 'Where do you work?',
    answer:
      'We are based in Kanpur, Uttar Pradesh, India, and offer our services to clients worldwide.',
  },
  {
    question: 'Who do you work with?',
    answer:
      'Our services are a good fit for local businesses, startups and online stores. If you are something else, tell us what you need.',
  },
  {
    question: 'How much do your services cost?',
    answer:
      'We aim to be budget-friendly. Every quote is based on your goals and scope, so you can start with only what you need.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'It depends on the service and the size of the project. We discuss the timeline with you based on your brief.',
  },
  {
    question: 'Which services do you offer?',
    answer:
      'Social media management, SEO, digital marketing, video editing and software development. Choose one or combine them.',
  },
  {
    question: 'How quickly do you reply?',
    answer: 'We reply within 24 hours, 7 days a week.',
  },
];
