import 'server-only';
import { revalidatePath } from 'next/cache';

/** Refreshes every page that shows blog content after a dashboard change. */
export function revalidateBlog(...slugs: (string | undefined)[]) {
  revalidatePath('/blogs');
  revalidatePath('/sitemap.xml');
  revalidatePath('/llms.txt');
  revalidatePath('/llms-full.txt');
  for (const slug of slugs) {
    if (slug) revalidatePath(`/blogs/${slug}`);
  }
}
