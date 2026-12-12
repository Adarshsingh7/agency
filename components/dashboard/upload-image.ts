import { POST_IMAGE_MAX_BYTES } from '@/lib/post-types';

const MAX_WIDTH = 1600;
const KEEP_AS_IS_BYTES = 600_000;

const toBlob = (canvas: HTMLCanvasElement, type: string) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.85));

/** Shrinks large photos in the browser so uploads stay small and pages load fast. */
async function prepareImage(file: File): Promise<Blob> {
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
    throw new Error('Upload a JPG, PNG, WebP or GIF image.');
  }
  // Redrawing a GIF would drop its animation.
  if (file.type === 'image/gif') return file;

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error('That file is not a readable image.');
  });
  if (file.size <= KEEP_AS_IS_BYTES && bitmap.width <= MAX_WIDTH) return file;

  const scale = Math.min(1, MAX_WIDTH / bitmap.width);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d');
  if (!context) return file;
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  // PNG becomes WebP so transparency survives the compression.
  let blob = await toBlob(canvas, file.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp');
  if (!blob || blob.size > POST_IMAGE_MAX_BYTES) {
    context.globalCompositeOperation = 'destination-over';
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    blob = await toBlob(canvas, 'image/jpeg');
  }
  return blob ?? file;
}

/** Uploads an image and returns the URL to put in the post. */
export async function uploadImage(file: File): Promise<string> {
  const blob = await prepareImage(file);
  if (blob.size > POST_IMAGE_MAX_BYTES) {
    throw new Error(`The image must be smaller than ${POST_IMAGE_MAX_BYTES / 1_000_000} MB.`);
  }
  const form = new FormData();
  form.append('image', blob, file.name);
  const res = await fetch('/api/admin/uploads', { method: 'POST', body: form });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not upload the image.');
  return data.url as string;
}
