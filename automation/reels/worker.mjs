#!/usr/bin/env node
// Worker CLI that the local Claude runs. See .claude/commands/make-reels.md.
//
//   node automation/reels/worker.mjs next
//   node automation/reels/worker.mjs build <folder> [--keep-html]
//   node automation/reels/worker.mjs render <folder>
//   node automation/reels/worker.mjs submit <folder>
//   node automation/reels/worker.mjs fail <folder> "<reason>"
//
// Targets https://sppeedy.com. Set SITE_URL=http://localhost:3000 for a local run.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { composition } from './template.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const WORK = path.join(ROOT, 'reel');
const GLOBAL = path.join(WORK, 'global-assets');
const MODULES = path.join(HERE, 'node_modules');

try {
  for (const line of fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split(/\r?\n/)) {
    const m = /^\s*(ADMIN_PASSWORD|LIVE_ADMIN_PASSWORD|GEMINI_API_KEY|GEMINI_TTS_MODEL)\s*=\s*"?([^"]*)"?\s*$/.exec(line);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
} catch {}

const SITE = (process.env.SITE_URL || 'https://sppeedy.com').replace(/\/$/, '');
const MOCK = !!process.env.REELS_MOCK_VOICE;
const MIN_SECONDS = 8;
const MAX_SECONDS = 90;
const STYLE = {
  english: 'Confident, energetic social media voiceover in clear English. Natural pace, no long pauses.',
  hindi: 'Confident, energetic social media voiceover in natural conversational Hindi. Say English words with an Indian English accent.',
};

/* ---- dashboard ---- */

let cookie = '';
async function api(route, method = 'GET', body) {
  if (!cookie) {
    const local = /^https?:\/\/(localhost|127\.0\.0\.1)/.test(SITE);
    const password = local ? process.env.ADMIN_PASSWORD : process.env.LIVE_ADMIN_PASSWORD || process.env.ADMIN_PASSWORD;
    if (!password) throw new Error('ADMIN_PASSWORD is not set in .env.local.');
    const login = await fetch(`${SITE}/api/admin/session`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (!login.ok) throw new Error(`Dashboard login at ${SITE} failed (${login.status}).`);
    cookie = login.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
  }
  const res = await fetch(`${SITE}${route}`, {
    method,
    headers: { cookie, ...(body && { 'content-type': 'application/json' }) },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status} from ${route}`);
  return data;
}
const patch = (id, action, extra) => api(`/api/admin/reels/${id}`, 'PATCH', { action, ...extra });

/** Uploads straight to Cloudinary with a signature from the dashboard. */
async function upload(kind, file, type) {
  const signed = await api('/api/admin/uploads', 'POST', { kind });
  const form = new FormData();
  for (const [key, value] of Object.entries(signed.fields)) form.append(key, value);
  form.append('file', new Blob([fs.readFileSync(file)], { type }), path.basename(file));
  const res = await fetch(signed.uploadUrl, { method: 'POST', body: form });
  const data = await res.json().catch(() => ({}));
  if (!data.secure_url) throw new Error(data.error?.message || `Could not upload the ${kind}.`);
  return data.secure_url;
}

/* ---- tools ---- */

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', maxBuffer: 50_000_000 });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${path.basename(command)} failed:\n${(result.stdout + result.stderr).slice(-4000)}`);
  return { out: result.stdout, err: result.stderr };
}
function hyperframes(args, cwd) {
  const home = path.join(MODULES, 'hyperframes');
  if (!fs.existsSync(home)) throw new Error('Run "npm install" inside automation/reels first.');
  const { bin } = readJson(path.join(home, 'package.json'));
  return run(process.execPath, [path.join(home, typeof bin === 'string' ? bin : bin.hyperframes), ...args], cwd).out;
}
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const writeJson = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2));
const seconds = (file) =>
  Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).out.trim());
const round = (n) => Math.round(n * 1000) / 1000;
const inside = (dir, file) => path.resolve(dir, file).startsWith(path.resolve(dir) + path.sep);

/* ---- voice and captions ---- */

async function speak(text, job) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY is not set in .env.local.');
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      model: process.env.GEMINI_TTS_MODEL || 'gemini-3.8-flash-tts',
      input: [{
        type: 'user_input',
        content: [{ type: 'text', text, annotations: [{ type: 'speech_metadata', style: STYLE[job.language] ?? STYLE.english }] }],
      }],
      response_format: { type: 'audio' },
      generation_config: { speech_config: [{ voice: job.voice }] },
    }),
    signal: AbortSignal.timeout(180_000),
  });
  if (!res.ok) throw new Error(`Gemini voice ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const find = (node) => {
    if (!node || typeof node !== 'object') return null;
    if (typeof node.data === 'string' && (node.type === 'audio' || node.mime_type?.startsWith('audio/'))) return node.data;
    for (const value of Object.values(node)) {
      const found = find(value);
      if (found) return found;
    }
    return null;
  };
  const audio = find(await res.json());
  if (!audio) throw new Error('Gemini returned no audio.');
  return Buffer.from(audio, 'base64');
}

async function voiceFor(scene, job, cache) {
  const key = crypto.createHash('sha256').update(JSON.stringify([job.voice, job.language, scene.voice, MOCK])).digest('hex').slice(0, 20);
  const file = path.join(cache, `${key}.wav`);
  if (fs.existsSync(file)) return file;
  if (MOCK) {
    const length = Math.max(1.5, scene.voice.split(/\s+/).length / 2.6);
    run('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', `sine=frequency=220:duration=${length.toFixed(2)}`, '-af', 'volume=0.5', file]);
  } else {
    fs.writeFileSync(file, await speak(scene.voice, job));
  }
  return file;
}

/**
 * The voice service gives no word timings, so they are estimated: the spoken part
 * of the clip is shared out by word length, with extra time after punctuation.
 */
function wordTimings(source, scene, start) {
  const total = seconds(source);
  const log = run('ffmpeg', ['-i', source, '-af', 'silencedetect=n=-40dB:d=0.08', '-f', 'null', '-']).err;
  const starts = [...log.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => Number(m[1]));
  const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
  let lead = starts[0] !== undefined && starts[0] < 0.05 ? (ends[0] ?? 0) : 0;
  let tail = starts.length && (ends.at(-1) ?? total) >= total - 0.05 ? starts.at(-1) : total;
  // A very quiet clip reads as all silence; share the words over the whole clip then.
  if (tail - lead < total * 0.3) [lead, tail] = [0, total];

  const words = scene.voice.split(/\s+/).filter(Boolean);
  const weight = (w) => [...w].length + 1 + (/[.!?।]$/.test(w) ? 5 : /[,;:]$/.test(w) ? 2 : 0);
  const sum = words.reduce((n, w) => n + weight(w), 0);
  const bare = (w) => w.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '');
  const keys = new Set((scene.keywords ?? []).flatMap((k) => k.split(/\s+/)).map(bare));
  let spoken = lead;
  return words.map((text) => {
    const at = round(Math.max(0, start + spoken - 0.1)); // on screen 100 ms before the voice
    spoken += ((tail - lead) * weight(text)) / sum;
    return { text, at, key: keys.has(bare(text)) };
  });
}

function soundsFor(scene, start, dir, assets) {
  return (scene.sfx ?? []).map(({ name, at = 0 }) => {
    const from = path.join(GLOBAL, 'sfx', `${name}.mp3`);
    fs.copyFileSync(from, path.join(assets, `sfx-${name}.mp3`));
    return { src: `assets/sfx-${name}.mp3`, start: round(start + at), duration: round(seconds(from)) };
  });
}

/* ---- commands ---- */

async function next() {
  const brief = await api('/api/admin/reels/claim', 'POST', { worker: os.hostname() });
  if (!brief.job) return console.log(`NOTHING TO DO: ${brief.reason}`);
  const dir = path.join(WORK, `job-${brief.job.id}-v${brief.job.version}`);
  fs.mkdirSync(path.join(dir, 'refs'), { recursive: true });
  try {
    for (const [i, ref] of brief.refs.entries()) {
      if (!ref.url.startsWith('https://res.cloudinary.com/')) throw new Error('A reference image has an unexpected address.');
      const res = await fetch(ref.url);
      if (!res.ok) throw new Error(`Could not download reference ${ref.name} (${res.status}).`);
      const type = res.headers.get('content-type') ?? '';
      const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg';
      ref.file = `ref-${i + 1}.${ext}`;
      fs.writeFileSync(path.join(dir, 'refs', ref.file), Buffer.from(await res.arrayBuffer()));
    }
    writeJson(path.join(dir, 'brief.json'), brief);
    const workflow = fs.readFileSync(path.join(ROOT, 'VIDEO_WORKFLOW.md'), 'utf8');
    const checklist = path.join(dir, 'CHECKLIST.md');
    if (!fs.existsSync(checklist)) fs.writeFileSync(checklist, workflow.slice(workflow.indexOf('## Phase 1')));
    const storyboard = path.join(dir, 'storyboard.json');
    if (brief.previous && !fs.existsSync(storyboard)) writeJson(storyboard, brief.previous.storyboard);
  } catch (error) {
    await patch(brief.job.id, 'fail', { message: error.message });
    throw error;
  }
  console.log(`JOB ${brief.job.id} v${brief.job.version}: ${brief.job.title}`);
  console.log(`Folder: ${dir}`);
  console.log(`Voiceover: ${brief.job.language}, voice ${brief.job.voice}. Script locked: ${brief.job.lock_script}`);
  console.log(`References: ${brief.refs.map((r) => `refs/${r.file} (${r.purpose})`).join(', ') || 'none'}`);
  if (brief.feedback.length) console.log(`This is a REVISION. Last feedback: ${JSON.stringify(brief.feedback.at(-1))}`);
  console.log('Read brief.json and VIDEO_WORKFLOW.md, write storyboard.json, then run: build, render, submit.');
}

function validate(board, dir) {
  const problems = [];
  const need = (ok, message) => ok || problems.push(message);
  need(typeof board.hook === 'string' && board.hook.trim(), 'hook is required');
  need(Array.isArray(board.hook_options) && board.hook_options.length === 3, 'hook_options needs exactly 3 entries');
  need(typeof board.hook_changed === 'boolean', 'hook_changed must be true or false');
  need(typeof board.caption === 'string' && board.caption.trim() && board.caption.length <= 2200, 'caption is required (max 2200 characters)');
  need(Array.isArray(board.scenes) && board.scenes.length >= 2 && board.scenes.length <= 12, 'scenes: 2 to 12 entries');
  for (const [i, scene] of (board.scenes ?? []).entries()) {
    const at = `scene ${i + 1}:`;
    need(scene.voice?.trim(), `${at} voice is required`);
    need(scene.headline?.trim() && scene.headline.length <= 70, `${at} headline is required (max 70 characters)`);
    need((scene.points?.length ?? 0) <= 3, `${at} max 3 points`);
    need((scene.points ?? []).every((p) => p.length <= 60), `${at} each point max 60 characters`);
    need(!((scene.image || scene.art) && scene.points?.length > 1), `${at} with an image or art use at most 1 point`);
    if (scene.art) {
      const art = path.resolve(dir, scene.art);
      const ok = inside(dir, scene.art) && art.endsWith('.svg') && fs.existsSync(art);
      need(ok, `${at} art must be an .svg file in the job folder`);
      need(!ok || !/<script|<foreignObject|\son\w+=|href\s*=\s*["'](?!#)/i.test(fs.readFileSync(art, 'utf8')), `${at} art may not contain scripts or external links`);
    }
    const screen = [scene.kicker, scene.headline, ...(scene.points ?? [])].join(' ');
    need(!/[ऀ-ॿ]/.test(screen), `${at} kicker, headline and points must be English`);
    if (scene.image) need(inside(dir, scene.image) && fs.existsSync(path.resolve(dir, scene.image)), `${at} image not found in the job folder`);
    for (const s of scene.sfx ?? []) {
      need(/^[\w-]+$/.test(s.name ?? '') && fs.existsSync(path.join(GLOBAL, 'sfx', `${s.name}.mp3`)), `${at} no sound "${s.name}" in reel/global-assets/sfx`);
      need((s.at ?? 0) >= 0, `${at} sfx "at" must be 0 or more`);
    }
    for (const e of scene.effects ?? []) {
      need(['shake', 'buzz', 'redlight'].includes(e.type) && e.at >= 0, `${at} effects need type shake, buzz or redlight, and "at" in seconds`);
    }
  }
  if (problems.length) throw new Error(`storyboard.json problems:\n- ${problems.join('\n- ')}`);
}

async function build(dir, keepHtml) {
  const brief = readJson(path.join(dir, 'brief.json'));
  const board = readJson(path.join(dir, 'storyboard.json'));
  validate(board, dir);
  const cache = path.join(WORK, 'tts-cache');
  const parts = path.join(dir, 'audio');
  const assets = path.join(dir, 'assets');
  for (const folder of [cache, parts, assets]) fs.mkdirSync(folder, { recursive: true });

  let start = 0;
  const list = [];
  const timed = [];
  for (const [i, scene] of board.scenes.entries()) {
    const source = await voiceFor(scene, brief.job, cache);
    // Each scene lasts exactly as long as its narration plus a short breath.
    const duration = round(seconds(source) + 0.25);
    const part = path.join(parts, `${i}.wav`);
    run('ffmpeg', ['-y', '-v', 'error', '-i', source, '-af', 'apad', '-t', String(duration), '-ar', '48000', '-ac', '2', part]);
    Object.assign(scene, { start: round(start), duration });
    timed.push({ ...scene, words: wordTimings(source, scene, start), sounds: soundsFor(scene, start, dir, assets) });
    start = round(start + duration);
    list.push(`file '${i}.wav'`);
  }
  if (start < MIN_SECONDS || start > MAX_SECONDS) {
    throw new Error(`Reel is ${start}s. Keep it between ${MIN_SECONDS} and ${MAX_SECONDS} seconds.`);
  }
  fs.writeFileSync(path.join(parts, 'list.txt'), list.join('\n'));
  run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', path.join(dir, 'voice.wav')], parts);

  const copy = (from, to) => fs.copyFileSync(path.join(MODULES, from), path.join(assets, to));
  fs.copyFileSync(path.join(HERE, 'brand', 'logo.svg'), path.join(assets, 'logo.svg'));
  copy('gsap/dist/gsap.min.js', 'gsap.min.js');
  copy('@fontsource/anton/files/anton-latin-400-normal.woff2', 'anton.woff2');
  copy('@fontsource/dm-sans/files/dm-sans-latin-700-normal.woff2', 'dmsans.woff2');
  copy('@fontsource/caveat/files/caveat-latin-700-normal.woff2', 'caveat.woff2');
  copy('@fontsource/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-700-normal.woff2', 'devanagari.woff2');
  const musicSource = path.join(GLOBAL, 'music.mp3');
  const music = fs.existsSync(musicSource) ? 'assets/music.mp3' : null;
  if (music) fs.copyFileSync(musicSource, path.join(assets, 'music.mp3'));

  writeJson(path.join(dir, 'storyboard.json'), board);
  const html = path.join(dir, 'index.html');
  if (!(keepHtml && fs.existsSync(html))) {
    const scenes = timed.map((s) => (s.art ? { ...s, artMarkup: fs.readFileSync(path.resolve(dir, s.art), 'utf8') } : s));
    fs.writeFileSync(html, composition({ scenes, duration: start, site: brief.brand.site, music }));
  }
  console.log(`Built ${start}s, ${board.scenes.length} scenes: ${html}`);
  if (keepHtml) console.log('Kept your index.html. Its data-start/data-duration must match the new scene timings in storyboard.json.');
}

/** Stretches of 1 second or more where the picture does not change. */
function stillFrames(file) {
  const log = run('ffmpeg', ['-i', file, '-vf', 'freezedetect=n=-60dB:d=1', '-map', '0:v', '-f', 'null', '-']).err;
  return [...log.matchAll(/freeze_start: ([\d.]+)/g)].map((m) => `${Number(m[1]).toFixed(1)}s`);
}

async function render(dir) {
  const brief = readJson(path.join(dir, 'brief.json'));
  const board = readJson(path.join(dir, 'storyboard.json'));
  await patch(brief.job.id, 'heartbeat');
  console.log(hyperframes(['lint'], dir));
  const out = path.join(dir, 'out.mp4');
  fs.rmSync(out, { force: true });
  hyperframes(['render', '--output', 'out.mp4', '--fps', '30'], dir);
  const qa = path.join(dir, 'qa');
  fs.rmSync(qa, { recursive: true, force: true });
  fs.mkdirSync(qa);
  for (const [i, scene] of board.scenes.entries()) {
    const at = (scene.start + scene.duration * 0.8).toFixed(2);
    run('ffmpeg', ['-y', '-v', 'error', '-ss', at, '-i', out, '-frames:v', '1', '-vf', 'scale=540:-1', path.join(qa, `scene-${i + 1}.jpg`)]);
  }
  run('ffmpeg', ['-y', '-v', 'error', '-ss', Math.min(1.2, board.scenes[0].duration * 0.8).toFixed(2), '-i', out, '-frames:v', '1', path.join(dir, 'cover.jpg')]);
  const still = stillFrames(out);
  console.log(`Rendered ${out}\nStill frames: ${still.length ? `FIX, picture stops at ${still.join(', ')}` : 'none'}`);
  console.log(`LOOK at every frame in ${qa}, then add "review": { "score", "notes" } to storyboard.json and submit.`);
}

async function submit(dir) {
  const brief = readJson(path.join(dir, 'brief.json'));
  const board = readJson(path.join(dir, 'storyboard.json'));
  validate(board, dir);
  const out = path.join(dir, 'out.mp4');
  if (!fs.existsSync(out)) throw new Error('out.mp4 is missing. Run render first.');
  if (typeof board.review?.score !== 'number') throw new Error('Add review.score (0 to 10) and review.notes to storyboard.json.');
  const scenesOnly = (b) => JSON.stringify(b.scenes);
  const html = path.join(dir, 'index.html');
  if (fs.statSync(out).mtimeMs < fs.statSync(html).mtimeMs) throw new Error('index.html changed after the last render. Render again.');
  if (!scenesOnly(board)) throw new Error('storyboard.json has no scenes.');
  const info = JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-of', 'json', out]).out);
  const video = info.streams.find((s) => s.codec_type === 'video');
  if (video?.width !== 1080 || video?.height !== 1920) throw new Error('Video must be 1080x1920.');
  if (!info.streams.some((s) => s.codec_type === 'audio')) throw new Error('Video has no audio.');
  if (stillFrames(out).length && board.review.score > 8) throw new Error('The video has still frames, so the score cannot be above 8.');
  if (MOCK) throw new Error('This was built with a test tone (REELS_MOCK_VOICE). Unset it and build again.');

  const videoUrl = await upload('video', out, 'video/mp4');
  const coverUrl = await upload('image', path.join(dir, 'cover.jpg'), 'image/jpeg');
  const result = await patch(brief.job.id, 'submit', { videoUrl, coverUrl, storyboard: board, voice: brief.job.voice });
  console.log(`Submitted job ${brief.job.id} v${result.version} for review: ${SITE}/dashboard/reels/${brief.job.id}`);
}

async function fail(dir, message) {
  const brief = readJson(path.join(dir, 'brief.json'));
  await patch(brief.job.id, 'fail', { message: message || 'Worker failed' });
  console.log(`Job ${brief.job.id} marked failed.`);
}

const [command, target, ...rest] = process.argv.slice(2);
const dir = target ? path.resolve(target) : null;
const commands = {
  next: () => next(),
  build: () => build(dir, rest.includes('--keep-html')),
  render: () => render(dir),
  submit: () => submit(dir),
  fail: () => fail(dir, rest.join(' ')),
};
if (!commands[command] || (command !== 'next' && !dir)) {
  console.error('Usage: node automation/reels/worker.mjs next | build <dir> [--keep-html] | render <dir> | submit <dir> | fail <dir> <reason>');
  process.exit(1);
}
commands[command]().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
