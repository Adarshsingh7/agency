import 'server-only';
import { SITE_URL, absoluteUrl } from '@/lib/seo';

/**
 * Notifies IndexNow (Bing / ChatGPT Search) when a post is published or updated.
 * Set INDEXNOW_KEY in your environment to enable; no-ops safely when unset.
 */
export async function pingIndexNow(urls: string[]): Promise<void> {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key || urls.length === 0) return;

  const host = new URL(SITE_URL).host;
  const keyLocation =
    process.env.INDEXNOW_KEY_LOCATION?.trim() || absoluteUrl('/indexnow.txt');

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key,
        keyLocation,
        urlList: urls,
      }),
    });
    if (!res.ok) {
      console.warn(`[indexnow] ping returned HTTP ${res.status}`);
    }
  } catch (error) {
    console.warn('[indexnow] ping failed', error);
  }
}
