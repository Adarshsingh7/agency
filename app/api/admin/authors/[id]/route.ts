import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import {
  authorSlugTaken,
  deleteAuthor,
  parseAuthorInput,
  saveAuthor,
} from '@/lib/authors';
import { revalidateAuthors } from '@/lib/revalidate';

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

  const parsed = parseAuthorInput(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  try {
    if (await authorSlugTaken(parsed.value.slug, auth.id)) {
      return NextResponse.json(
        { error: `The slug "${parsed.value.slug}" is already used.` },
        { status: 409 }
      );
    }
    const { author, previousSlug } = await saveAuthor(parsed.value, auth.id);
    revalidateAuthors(author.slug, previousSlug);
    return NextResponse.json({ author });
  } catch (error) {
    console.error('[admin/authors] update failed', error);
    return NextResponse.json({ error: 'Could not save the author.' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, ctx: Ctx) {
  const auth = await authedId(ctx);
  if (auth.error) return auth.error;

  try {
    const result = await deleteAuthor(auth.id);
    if (!result.ok) {
      if (result.reason === 'in-use') {
        return NextResponse.json(
          {
            error: `${result.count} post${result.count === 1 ? ' still names' : 's still name'} this author. Pick another author on ${result.count === 1 ? 'that post' : 'those posts'} first, or set the author to draft to hide the profile.`,
          },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: 'Author not found.' }, { status: 404 });
    }
    revalidateAuthors(result.slug);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[admin/authors] delete failed', error);
    return NextResponse.json({ error: 'Could not delete the author.' }, { status: 500 });
  }
}
