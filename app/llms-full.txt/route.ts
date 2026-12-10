import { blocksToText, stripLinks } from '@/lib/article-content';
import { getAllArticles } from '@/lib/posts';
import { CASE_STUDIES } from '@/lib/scribble-data';
import {
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  absoluteUrl,
  authorPath,
} from '@/lib/seo';
import { getPublishedAuthors } from '@/lib/authors';
import { AUTHOR_ROLE_LABEL } from '@/lib/author-types';
import { SERVICE_PAGES } from '@/lib/service-pages';
import { REGION_PAGES } from '@/lib/region-pages';
import { STUDIO_FAQS } from '@/lib/studio-content';

// GEO: full plain-text/markdown knowledge base for AI answer engines.
export const revalidate = 3600;

export async function GET() {
  const articles = (await getAllArticles()).filter((a) => !a.noindex);

  const lines: string[] = [
    `# ${SITE_NAME} — Full Context`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `- Website: ${absoluteUrl('/')}`,
    `- Contact: ${SITE_EMAIL}`,
    `- Studio Base: ${SITE_LOCATION.label}`,
    '- Regions Served: Worldwide, Thailand, United Kingdom, United Arab Emirates',
    '- Response Time: Within 24 hours, 7 days a week',
    '',
    '---',
    '',
    '## Services',
    '',
    ...SERVICE_PAGES.flatMap((s) => [
      `### ${s.serviceName}`,
      `URL: ${absoluteUrl(s.path)}`,
      s.tldr,
      '',
      'Key Deliverables:',
      ...s.deliverables.map((d) => `- ${d}`),
      '',
    ]),
    '---',
    '',
    '## Frequently Asked Questions',
    '',
    ...STUDIO_FAQS.flatMap((f) => [`**${f.question}**`, f.answer, '']),
  ];

  if (CASE_STUDIES.length > 0) {
    lines.push('---', '', '## Case Studies', '');
    for (const c of CASE_STUDIES) {
      lines.push(
        `### ${c.headline} (${c.client})`,
        `URL: ${absoluteUrl(`/cases/${c.slug}`)}`,
        `Services: ${c.servicesLabel} | Metric: ${c.metric} | Timeframe: ${c.timeframe}`,
        c.summary,
        ...(c.note ? [`Note: ${c.note}`] : []),
        ...(c.links?.map((l) => `Link: ${l.label} (${l.url})`) ?? []),
        ''
      );
    }
  }

  lines.push('---', '', '## Target Regions', '');
  for (const r of REGION_PAGES) {
    lines.push(
      `### ${r.countryName}`,
      `URL: ${absoluteUrl(r.path)}`,
      r.tldr,
      ''
    );
  }

  const people = await getPublishedAuthors();
  if (people.length) {
    lines.push('---', '', '## People', '');
    for (const p of people) {
      lines.push(
        `### ${p.name} (${AUTHOR_ROLE_LABEL[p.role]})`,
        `URL: ${absoluteUrl(authorPath(p.slug))}`,
        ...(p.jobTitle ? [`Job title: ${p.jobTitle}`] : []),
        p.bio,
        ...(p.links.length ? [`Profiles: ${p.links.map((l) => `${l.label} ${l.url}`).join(', ')}`] : []),
        ''
      );
    }
  }

  lines.push('---', '', '## Published Blog Posts', '');
  for (const a of articles) {
    const writer = a.authors?.[0]?.name || a.author;
    lines.push(
      `### ${a.title}`,
      `URL: ${absoluteUrl(`/blogs/${a.slug}`)}`,
      ...(writer ? [`Author: ${writer}`] : []),
      `Topic: ${a.categoryLabel} | Read time: ${a.readTime}`,
      `Summary: ${a.seoDescription}`,
      ''
    );
    if (a.keyTakeaways?.length) {
      lines.push(
        'Key Takeaways:',
        ...a.keyTakeaways.map((t) => `- ${stripLinks(t)}`),
        ''
      );
    }
    lines.push(blocksToText(a.content), '');
    if (a.faqs?.length) {
      lines.push(
        'Article FAQs:',
        ...a.faqs.flatMap((f) => [`- **${f.question}**: ${stripLinks(f.answer)}`]),
        ''
      );
    }
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
