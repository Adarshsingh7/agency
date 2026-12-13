import 'server-only';
import { createHash } from 'node:crypto';

/**
 * Blog media goes straight from the browser to Cloudinary with a signature made
 * here (large videos would not fit through a serverless function). Images are
 * optimized as they are uploaded. The API secret never leaves the server.
 */

const FOLDER = 'sppeedy/blog';
const TEMP_FOLDER = 'sppeedy/tmp';
const FORMATS = { image: 'jpg,png,webp,gif', video: 'mp4,webm', audio: 'mp3,wav,m4a' } as const;
const BLOG_IMAGE = 'c_limit,w_1600,h_1600/q_auto:good';

export type UploadKind = keyof typeof FORMATS;

function credentials() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  return cloudName && apiKey && apiSecret ? { cloudName, apiKey, apiSecret } : null;
}

type Credentials = NonNullable<ReturnType<typeof credentials>>;

/** Adds the timestamp, API key and signature that Cloudinary requires. */
function sign(params: Record<string, string>, { apiKey, apiSecret }: Credentials) {
  const signed = { ...params, timestamp: String(Math.floor(Date.now() / 1000)) };
  // Cloudinary expects the parameters in alphabetical order, followed by the secret.
  const toSign = Object.entries(signed)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
  const signature = createHash('sha1').update(toSign + apiSecret).digest('hex');
  return { ...signed, api_key: apiKey, signature };
}

const endpoint = ({ cloudName }: Credentials, kind: UploadKind, action: 'upload' | 'destroy') =>
  // Cloudinary files audio under its video resource type.
  `https://api.cloudinary.com/v1_1/${cloudName}/${kind === 'audio' ? 'video' : kind}/${action}`;

export function signUpload(kind: UploadKind) {
  const account = credentials();
  if (!account) return null;
  const params: Record<string, string> = { allowed_formats: FORMATS[kind], folder: FOLDER };
  if (kind === 'image') params.transformation = BLOG_IMAGE;
  return { uploadUrl: endpoint(account, kind, 'upload'), fields: sign(params, account) };
}

async function post(url: string, fields: Record<string, string | Blob>) {
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.append(key, value);
  const res = await fetch(url, { method: 'POST', body: form, signal: AbortSignal.timeout(20_000) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error?.message || `Cloudinary answered ${res.status}.`);
  return data as Record<string, string>;
}

/**
 * Has Cloudinary shrink and compress an image, then returns the result so it can
 * be stored here. Nothing is kept on Cloudinary. Returns null if it is not set up.
 */
export async function optimizeImage(bytes: Uint8Array, maxSide: number) {
  const account = credentials();
  if (!account) return null;

  const uploaded = await post(endpoint(account, 'image', 'upload'), {
    ...sign(
      {
        folder: TEMP_FOLDER,
        format: 'webp',
        transformation: `c_limit,w_${maxSide},h_${maxSide}/q_auto:good`,
      },
      account
    ),
    file: new Blob([new Uint8Array(bytes)]),
  });

  try {
    const res = await fetch(uploaded.secure_url, { signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`Could not download the optimized image (${res.status}).`);
    return new Uint8Array(await res.arrayBuffer());
  } finally {
    await post(
      endpoint(account, 'image', 'destroy'),
      sign({ public_id: uploaded.public_id }, account)
    ).catch((error) => console.error('[cloudinary] temporary file not removed', error));
  }
}
