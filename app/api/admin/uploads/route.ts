import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { signUpload } from '@/lib/cloudinary';

export const dynamic = 'force-dynamic';

/** Returns a short-lived signature that lets the dashboard upload one kind of file. */
export async function POST(req: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const kind = body?.kind;
  if (kind !== 'image' && kind !== 'video' && kind !== 'audio') {
    return NextResponse.json({ error: 'Choose an image, a video or an audio file.' }, { status: 400 });
  }

  const upload = signUpload(kind);
  if (!upload) {
    return NextResponse.json(
      {
        error:
          'Cloudinary is not set up. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.',
      },
      { status: 503 }
    );
  }
  return NextResponse.json(upload);
}
