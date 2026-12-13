import type { UploadKind } from '@/lib/cloudinary';

const RULES = {
  image: {
    types: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    wrongType: 'Upload a JPG, PNG, WebP or GIF image.',
    maxMb: 10,
  },
  video: {
    types: ['video/mp4', 'video/webm'],
    wrongType: 'Upload an MP4 or WebM video.',
    maxMb: 100,
  },
  audio: {
    types: ['audio/mpeg', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/x-m4a'],
    wrongType: 'Upload an MP3, WAV or M4A file.',
    maxMb: 50,
  },
} as const;

export const acceptFor = (kind: UploadKind) => RULES[kind].types.join(',');

/** XMLHttpRequest, because fetch cannot report upload progress. */
function send(url: string, form: FormData, onProgress: (percent: number) => void) {
  return new Promise<{ secure_url?: string; error?: { message?: string } }>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    xhr.responseType = 'json';
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => resolve(xhr.response ?? {});
    xhr.onerror = () => reject(new Error('The upload was interrupted. Check your connection.'));
    xhr.send(form);
  });
}

/** Uploads a file to Cloudinary and returns the URL to put in the post. */
export async function uploadMedia(
  kind: UploadKind,
  file: File,
  onProgress: (percent: number) => void
): Promise<string> {
  const rule = RULES[kind];
  if (!(rule.types as readonly string[]).includes(file.type)) throw new Error(rule.wrongType);
  if (file.size > rule.maxMb * 1_000_000) {
    throw new Error(`The ${kind} must be smaller than ${rule.maxMb} MB.`);
  }

  const res = await fetch('/api/admin/uploads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kind }),
  });
  const signed = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(signed.error || 'Could not start the upload.');

  const form = new FormData();
  for (const [key, value] of Object.entries(signed.fields as Record<string, string>)) {
    form.append(key, value);
  }
  form.append('file', file);

  const data = await send(signed.uploadUrl, form, onProgress);
  if (!data.secure_url) throw new Error(data.error?.message || `Could not upload the ${kind}.`);

  // The stored image is already optimized; this also picks the best format per visitor.
  return kind === 'image'
    ? data.secure_url.replace('/image/upload/', '/image/upload/f_auto,q_auto/')
    : data.secure_url;
}
