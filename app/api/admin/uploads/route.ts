import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { savePostImage } from '@/lib/post-images';
import { POST_IMAGE_MAX_BYTES } from '@/lib/post-types';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }

  // Reject oversized uploads before reading them into memory.
  const declared = Number(req.headers.get('content-length') ?? 0);
  if (declared > POST_IMAGE_MAX_BYTES + 50_000) {
    return NextResponse.json(
      { error: `The image must be smaller than ${POST_IMAGE_MAX_BYTES / 1_000_000} MB.` },
      { status: 413 }
    );
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get('image');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Choose an image to upload.' }, { status: 400 });
  }

  try {
    const url = await savePostImage(new Uint8Array(await file.arrayBuffer()));
    return NextResponse.json({ url });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not save the image.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
