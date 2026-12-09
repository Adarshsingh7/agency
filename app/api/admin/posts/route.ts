import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { parsePostInput, savePost, slugTaken } from '@/lib/posts';
import { getAuthorById } from '@/lib/authors';
import { revalidateBlog } from '@/lib/revalidate';
import { pingIndexNow } from '@/lib/indexnow';
import { absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }
  const parsed = parsePostInput(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  try {
    if (parsed.value.authorId !== null && !(await getAuthorById(parsed.value.authorId))) {
      return NextResponse.json({ error: 'That author no longer exists.' }, { status: 400 });
    }
    if (await slugTaken(parsed.value.slug)) {
      return NextResponse.json(
        { error: `The slug "${parsed.value.slug}" is already used.` },
        { status: 409 }
      );
    }
    const { post } = await savePost(parsed.value);
    revalidateBlog(post.slug);
    if (post.status === 'published' && !post.noindex) {
      void pingIndexNow([
        absoluteUrl(`/blogs/${post.slug}`),
        absoluteUrl('/blogs'),
      ]);
    }
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    console.error('[admin/posts] create failed', error);
    return NextResponse.json({ error: 'Could not save the post.' }, { status: 500 });
  }
}
