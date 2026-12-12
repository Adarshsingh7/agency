import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { deletePhoto, getAuthorById, savePhoto } from '@/lib/authors';
import { PHOTO_UPLOAD_MAX_BYTES } from '@/lib/author-types';
import { revalidateAuthors } from '@/lib/revalidate';

export const dynamic = 'force-dynamic';

type Ctx = { params: Promise<{ id: string }> };

async function authedAuthor(ctx: Ctx) {
  if (!(await isAdmin())) {
    return { error: NextResponse.json({ error: 'Not signed in.' }, { status: 401 }) };
  }
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) {
    return { error: NextResponse.json({ error: 'Bad id.' }, { status: 400 }) };
  }
  const author = await getAuthorById(id);
  if (!author) {
    return { error: NextResponse.json({ error: 'Author not found.' }, { status: 404 }) };
  }
  return { author };
}

export async function POST(req: NextRequest, ctx: Ctx) {
  const auth = await authedAuthor(ctx);
  if (auth.error) return auth.error;

  // Reject oversized uploads before reading them into memory.
  const declared = Number(req.headers.get('content-length') ?? 0);
  if (declared > PHOTO_UPLOAD_MAX_BYTES + 50_000) {
    return NextResponse.json(
      { error: `The photo must be smaller than ${PHOTO_UPLOAD_MAX_BYTES / 1_000_000} MB.` },
      { status: 413 }
    );
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get('photo');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Choose a photo to upload.' }, { status: 400 });
  }

  try {
    await savePhoto(auth.author.id, new Uint8Array(await file.arrayBuffer()));
    const author = await getAuthorById(auth.author.id);
    revalidateAuthors(auth.author.slug);
    return NextResponse.json({ author });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not save the photo.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, ctx: Ctx) {
  const auth = await authedAuthor(ctx);
  if (auth.error) return auth.error;
  try {
    await deletePhoto(auth.author.id);
    revalidateAuthors(auth.author.slug);
    return NextResponse.json({ author: await getAuthorById(auth.author.id) });
  } catch (error) {
    console.error('[admin/authors] photo delete failed', error);
    return NextResponse.json({ error: 'Could not remove the photo.' }, { status: 500 });
  }
}
