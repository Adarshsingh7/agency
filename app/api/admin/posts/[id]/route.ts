import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { deletePost, parsePostInput, publishPost, savePost, slugTaken } from '@/lib/posts';
import { getAuthorById } from '@/lib/authors';
import { revalidateBlog } from '@/lib/revalidate';
import { pingIndexNow } from '@/lib/indexnow';
import { absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

type Ctx = { params: Promise<{ id: string }> };

async function authedId(ctx: Ctx) {
  if (!(await isAdmin())) {
    return { error: NextResponse.json({ error: 'Not signed in.' }, { status: 401 }) };
  }
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) {
    return { error: NextResponse.json({ error: 'Bad id.' }, { status: 400 }) };
  }
  return { id };
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  const auth = await authedId(ctx);
  if (auth.error) return auth.error;

  const parsed = parsePostInput(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  try {
    if (parsed.value.authorId !== null && !(await getAuthorById(parsed.value.authorId))) {
      return NextResponse.json({ error: 'That author no longer exists.' }, { status: 400 });
    }
    if (await slugTaken(parsed.value.slug, auth.id)) {
      return NextResponse.json(
        { error: `The slug "${parsed.value.slug}" is already used.` },
        { status: 409 }
      );
    }
    const { post, previousSlug } = await savePost(parsed.value, auth.id);
    revalidateBlog(post.slug, previousSlug);
    if (post.status === 'published' && !post.noindex) {
      void pingIndexNow([
        absoluteUrl(`/blogs/${post.slug}`),
        absoluteUrl('/blogs'),
      ]);
    }
    return NextResponse.json({ post });
  } catch (error) {
    console.error('[admin/posts] update failed', error);
    return NextResponse.json({ error: 'Could not save the post.' }, { status: 500 });
  }
}

/** Publishes a draft from the post list. */
export async function PATCH(_req: NextRequest, ctx: Ctx) {
  const auth = await authedId(ctx);
  if (auth.error) return auth.error;

  try {
    const post = await publishPost(auth.id);
    if (!post) {
      return NextResponse.json({ error: 'That draft no longer exists.' }, { status: 404 });
    }
    revalidateBlog(post.slug);
    if (!post.noindex) {
      void pingIndexNow([
        absoluteUrl(`/blogs/${post.slug}`),
        absoluteUrl('/blogs'),
      ]);
    }
    return NextResponse.json({ post });
  } catch (error) {
    console.error('[admin/posts] publish failed', error);
    return NextResponse.json({ error: 'Could not publish the post.' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, ctx: Ctx) {
  const auth = await authedId(ctx);
  if (auth.error) return auth.error;

  try {
    const slug = await deletePost(auth.id);
    if (slug) revalidateBlog(slug);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[admin/posts] delete failed', error);
    return NextResponse.json({ error: 'Could not delete the post.' }, { status: 500 });
  }
}
