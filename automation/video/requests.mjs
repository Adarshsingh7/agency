// Reads video requests from the dashboard and records results (VIDEO_WORKFLOW.md).
//
//   node automation/video/requests.mjs list
//   node automation/video/requests.mjs rate <id> <score> "<notes>" [videoUrl]
//
// Targets https://sppeedy.com. Set SITE_URL=http://localhost:3000 for a local run.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dir = dirname(fileURLToPath(import.meta.url));
try {
  for (const line of readFileSync(join(dir, '../../.env.local'), 'utf8').split(/\r?\n/)) {
    const m = /^\s*(ADMIN_PASSWORD|LIVE_ADMIN_PASSWORD)\s*=\s*"?([^"]*)"?\s*$/.exec(line);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
} catch {}
const site = (process.env.SITE_URL || 'https://sppeedy.com').replace(/\/$/, '');
const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)/.test(site);
const password = isLocal ? process.env.ADMIN_PASSWORD : process.env.LIVE_ADMIN_PASSWORD || process.env.ADMIN_PASSWORD;
if (!password) throw new Error('ADMIN_PASSWORD is not set.');

const [command = 'list', id, score, notes = '', videoUrl] = process.argv.slice(2);
if (command !== 'list' && !(command === 'rate' && id && Number.isFinite(Number(score)))) {
  throw new Error('Usage: list | rate <id> <score> "<notes>" [videoUrl]');
}

const login = await fetch(`${site}/api/admin/session`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ password }),
});
if (!login.ok) throw new Error(`Admin login failed (${login.status}).`);
const cookie = login.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');

const res =
  command === 'list'
    ? await fetch(`${site}/api/admin/videos?status=pending`, { headers: { cookie } })
    : await fetch(`${site}/api/admin/videos/${Number(id)}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json', cookie },
        body: JSON.stringify({ score: Number(score), notes, ...(videoUrl && { videoUrl }) }),
      });
if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
console.log(JSON.stringify(await res.json(), null, 2));
