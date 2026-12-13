// One-time Google sign-in for Drive and YouTube. Saves the refresh token into .env.local;
// copy it to the Vercel environment variables as GOOGLE_REFRESH_TOKEN afterwards.
//
//   node automation/reels/google-auth.mjs
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const file = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../.env.local');
process.loadEnvFile(file);
const { GOOGLE_CLIENT_ID: id, GOOGLE_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) {
  console.error('Put GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET (OAuth "Desktop app" client) in .env.local first.');
  process.exit(1);
}
const redirect = 'http://127.0.0.1:53682';
const state = crypto.randomBytes(16).toString('hex');
const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
url.search = new URLSearchParams({
  client_id: id,
  redirect_uri: redirect,
  response_type: 'code',
  access_type: 'offline',
  prompt: 'consent',
  state,
  scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/youtube.upload',
});

const server = http.createServer(async (req, res) => {
  const query = new URL(req.url, redirect).searchParams;
  if (query.get('state') !== state || !query.get('code')) return res.end('Waiting for sign-in.');
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      code: query.get('code'), client_id: id, client_secret: secret, redirect_uri: redirect, grant_type: 'authorization_code',
    }),
  });
  const { refresh_token } = await response.json();
  if (!refresh_token) {
    res.end('Google did not return a token. Run the command again.');
    return server.close();
  }
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/).filter((l) => !l.startsWith('GOOGLE_REFRESH_TOKEN='));
  fs.writeFileSync(file, `${[...lines, `GOOGLE_REFRESH_TOKEN=${refresh_token}`].join('\n').trim()}\n`);
  res.end('Connected. You can close this tab.');
  console.log('Refresh token saved to .env.local.');
  server.close();
});
server.listen(53682, '127.0.0.1', () => console.log(`Open this link in your browser:\n\n${url}\n`));
