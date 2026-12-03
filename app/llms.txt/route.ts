import { getAllArticles } from '@/lib/posts';
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  absoluteUrl,
} from '@/lib/seo';

// GEO: a plain-text index of the site for AI answer engines (llms.txt convention).
export const revalidate = 3600;

export async function GET() {
  const articles = (await getAllArticles()).filter((a) => !a.noindex);
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    '## Main pages',
    `- [Services](${absoluteUrl('/services')}): social media, digital marketing, video editing, software development and SEO`,
    `- [Studio](${absoluteUrl('/studio')}): who we are`,
    `- [Contact](${absoluteUrl('/contact')}): start a project`,
    '',
    '## Blog',
    ...articles.map(
      (a) => `- [${a.title}](${absoluteUrl(`/blogs/${a.slug}`)}): ${a.seoDescription}`
    ),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
