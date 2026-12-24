import 'server-only';
import { revalidatePath } from 'next/cache';

/** The blog list, its numbered pages and the topic pages. */
function revalidateBlogLists() {
  revalidatePath('/blogs');
  revalidatePath('/blogs/page/[page]', 'page');
  revalidatePath('/blogs/topic/[topic]', 'page');
  revalidatePath('/blogs/topic/[topic]/page/[page]', 'page');
}

/** Refreshes every page that shows blog content after a dashboard change. */
export function revalidateBlog(...slugs: (string | undefined)[]) {
  revalidatePath('/');
  revalidateBlogLists();
  revalidatePath('/authors/[slug]', 'page');
  revalidatePath('/sitemap.xml');
  revalidatePath('/llms.txt');
  revalidatePath('/llms-full.txt');
  for (const slug of slugs) {
    if (slug) revalidatePath(`/blogs/${slug}`);
  }
}

/** Refreshes every page that shows an author after a dashboard change. */
export function revalidateAuthors(...slugs: (string | undefined)[]) {
  revalidatePath('/studio');
  revalidateBlogLists();
  // Every article page carries a byline and an author box.
  revalidatePath('/blogs/[slug]', 'page');
  revalidatePath('/sitemap.xml');
  revalidatePath('/llms.txt');
  revalidatePath('/llms-full.txt');
  for (const slug of slugs) {
    if (slug) revalidatePath(`/authors/${slug}`);
  }
}
