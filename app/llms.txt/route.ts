import { getAllArticles } from '@/lib/posts';
import { CASE_STUDIES } from '@/lib/scribble-data';
import { getPublishedAuthors } from '@/lib/authors';
import { AUTHOR_ROLE_LABEL } from '@/lib/author-types';
import {
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  absoluteUrl,
  authorPath,
} from '@/lib/seo';
import { SERVICE_PAGES } from '@/lib/service-pages';
import { REGION_PAGES } from '@/lib/region-pages';
import { STUDIO_SERVICES } from '@/lib/studio-content';

// GEO: a plain-text index of the site for AI answer engines (llms.txt convention).
export const revalidate = 3600;

export async function GET() {
  const articles = (await getAllArticles()).filter((a) => !a.noindex);
  const people = await getPublishedAuthors();
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    '## Key facts',
    `- Target regions: Thailand, United Kingdom, United Arab Emirates, and Worldwide (remote-first from ${SITE_LOCATION.label})`,
    '- Pricing: Budget-friendly, scope-based quotes and retainers',
    '- Response time: Within 24 hours, 7 days a week',
    `- Contact: ${SITE_EMAIL}`,
    `- Full context: [llms-full.txt](${absoluteUrl('/llms-full.txt')})`,
    '',
    '## Main pages',
    `- [Home](${absoluteUrl('/')}): studio overview and core capabilities`,
    `- [Services](${absoluteUrl('/services')}): social media, SEO, digital marketing, video editing and software development`,
    `- [Studio](${absoluteUrl('/studio')}): who we are and how we work`,
    `- [Blog](${absoluteUrl('/blogs')}): essays and playbooks on SMM, SEO, video and web engineering`,
    CASE_STUDIES.length > 0
      ? `- [Case Studies](${absoluteUrl('/cases')}): projects we have built, with the problem, the work and what we can prove`
      : `- [Case Studies](${absoluteUrl('/cases')}): client work and results (coming soon)`,
    `- [Contact](${absoluteUrl('/contact')}): start a project`,
    '',
    '## Services',
    ...SERVICE_PAGES.map(
      (s) => `- [${s.navLabel}](${absoluteUrl(s.path)}): ${s.description}`
    ),
    ...STUDIO_SERVICES.map(
      (s) =>
        `- [${s.name}](${absoluteUrl(`/services#${s.anchor}`)}): ${s.description}`
    ),
    '',
    '## Regions',
    ...REGION_PAGES.map(
      (r) => `- [${r.countryName}](${absoluteUrl(r.path)}): ${r.description}`
    ),
    '',
    ...(people.length
      ? [
          '## People',
          ...people.map(
            (p) =>
              `- [${p.name}](${absoluteUrl(authorPath(p.slug))}): ${AUTHOR_ROLE_LABEL[p.role]}${p.jobTitle ? `, ${p.jobTitle}` : ''}`
          ),
          '',
        ]
      : []),
    '## Blog',
    ...articles.map(
      (a) =>
        `- [${a.title}](${absoluteUrl(`/blogs/${a.slug}`)}): ${a.seoDescription}`
    ),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
