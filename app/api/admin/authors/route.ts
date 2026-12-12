import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { authorSlugTaken, listAuthorsAdmin, parseAuthorInput, saveAuthor } from '@/lib/authors';
import { revalidateAuthors } from '@/lib/revalidate';

export const dynamic = 'force-dynamic';

/** Lists authors (admin only) so the blog automation can attach one to each draft. */
export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }
  const authors = await listAuthorsAdmin();
  return NextResponse.json({
    authors: authors
      .filter((a) => a.status === 'published')
      .map(({ id, name, slug, jobTitle, role, expertise }) => ({ id, name, slug, jobTitle, role, expertise })),
  });
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }
  const parsed = parseAuthorInput(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  try {
    if (await authorSlugTaken(parsed.value.slug)) {
      return NextResponse.json(
        { error: `The slug "${parsed.value.slug}" is already used.` },
        { status: 409 }
      );
    }
    const { author } = await saveAuthor(parsed.value);
    revalidateAuthors(author.slug);
    return NextResponse.json({ author }, { status: 201 });
  } catch (error) {
    console.error('[admin/authors] create failed', error);
    return NextResponse.json({ error: 'Could not save the author.' }, { status: 500 });
  }
}
