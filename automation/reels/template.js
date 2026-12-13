// Turns a storyboard with timed scenes into a HyperFrames composition (1080x1920).

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// SPPEEDY brand, light mode only (colors from sppeedy.com).
export const THEMES = {
  paper: { bg: '#f6f4ef', accent: '#2438a6' },
  white: { bg: '#ffffff', accent: '#2438a6' },
  sky: { bg: '#eceefe', accent: '#2438a6' },
  blush: { bg: '#fce7f3', accent: '#b91c1c' },
  sun: { bg: '#fdf3c4', accent: '#2438a6' },
};
const ORDER = ['paper', 'sky', 'white', 'blush', 'sun'];

// Space the apps cover: like/share rail on the right, account name and caption at the bottom.
export const SAFE = { top: 250, right: 190, bottom: 500, left: 80 };
const TEXT_WIDTH = 1080 - SAFE.left - SAFE.right;

// Anton is narrow (about 0.5em per character); size so the longest word and the line count both fit.
function headlineSize(text) {
  const longest = Math.max(...String(text).split(/\s+/).map((w) => w.length), 1);
  const byLength = text.length <= 16 ? 210 : text.length <= 30 ? 165 : text.length <= 48 ? 132 : 108;
  return Math.min(byLength, Math.floor(TEXT_WIDTH / (longest * 0.55)));
}

function sceneHtml(scene, i) {
  const theme = THEMES[scene.theme] ?? THEMES[ORDER[i % ORDER.length]];
  const vars = `--bg:${theme.bg};--accent:${theme.accent}`;
  const points = (scene.points ?? []).map((p) => `<li class="in">${esc(p)}</li>`).join('');
  return `
    <section class="clip scene${i === 0 ? ' first' : ''}" id="s${i}" data-start="${scene.start}" data-duration="${scene.duration}" data-track-index="1" style="${vars}">
      <div class="blob in-blob"></div>
      <div class="blob2"></div>
      <div class="ring"></div>
      <div class="content">
        ${scene.kicker ? `<p class="kicker in">${esc(scene.kicker)}</p>` : ''}
        <h1 aria-label="${esc(scene.headline)}" style="font-size:${Math.min(headlineSize(String(scene.headline ?? '')), scene.artMarkup ? 128 : 210)}px">${String(scene.headline ?? '').split(/\s+/).filter(Boolean).map((w) => `<span class="w" aria-hidden="true">${esc(w)}</span>`).join(' ')}</h1>
        <div class="bar"></div>
        ${scene.artMarkup ? `<div class="art">${scene.artMarkup}</div>` : ''}
        ${scene.image ? `<div class="frame in"><img src="${esc(scene.image)}" alt=""></div>` : ''}
        ${points ? `<ul>${points}</ul>` : ''}
      </div>
    </section>`;
}

// Captions show up to three words at a time; a sentence end starts a new group.
function captionGroups(words) {
  const groups = [];
  for (const word of words) {
    const last = groups.at(-1);
    if (!last || last.length === 3 || /[.!?।]$/.test(last.at(-1).text)) groups.push([word]);
    else last.push(word);
  }
  return groups;
}

export function composition({ scenes, duration, site, music }) {
  const groups = captionGroups(scenes.flatMap((s) => s.words));
  const captions = groups
    .map((g) => `<div class="cap">${g.map((w) => `<span class="cw${w.key ? ' key' : ''}">${esc(w.text)}</span>`).join(' ')}</div>`)
    .join('');
  const sounds = scenes
    .flatMap((s) => s.sounds)
    .map((a, i) => `<audio id="sfx${i}" data-start="${a.start}" data-duration="${a.duration}" data-track-index="${4 + i}" data-volume="0.3" src="${esc(a.src)}"></audio>`)
    .join('\n    ');
  const cues = {
    groups: groups.map((g) => g.map((w) => w.at)),
    effects: scenes.flatMap((s) => (s.effects ?? []).map((e) => ({ type: e.type, at: s.start + e.at, dur: e.dur ?? 0.8 }))),
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1080, height=1920">
<script src="assets/gsap.min.js"></script>
<style>
  @font-face { font-family: "Anton"; src: url("assets/anton.woff2") format("woff2"); }
  @font-face { font-family: "DM Sans"; src: url("assets/dmsans.woff2") format("woff2"); font-weight: 700; }
  @font-face { font-family: "Caveat"; src: url("assets/caveat.woff2") format("woff2"); font-weight: 700; }
  @font-face { font-family: "Noto Devanagari"; src: url("assets/devanagari.woff2") format("woff2"); font-weight: 700; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1920px; overflow: hidden; background: #f6f4ef; color: #141414; }
  #root { position: relative; width: 100%; height: 100%; overflow: hidden; }
  .scene { position: absolute; inset: 0; overflow: hidden; background: var(--bg); color: #141414; }
  .blob { position: absolute; width: 760px; height: 760px; right: -330px; top: -300px; border-radius: 50%; background: var(--accent); opacity: .09; }
  .content { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; gap: 30px; padding: ${SAFE.top}px ${SAFE.right}px ${SAFE.bottom + 200}px ${SAFE.left}px; }
  .kicker { font: 700 68px/1.1 "Caveat", sans-serif; color: var(--accent); }
  h1 { font-family: "Anton", sans-serif; font-weight: 400; line-height: 1.1; text-transform: uppercase; overflow-wrap: break-word; }
  .w { display: inline-block; }
  .bar { flex: none; width: 220px; height: 18px; margin-top: -8px; border-radius: 9px; background: #facc15; transform-origin: left; }
  ul { list-style: none; display: flex; flex-direction: column; gap: 26px; }
  li { font: 700 46px/1.3 "DM Sans", sans-serif; background: #ffffff; padding: 24px 32px; border: 4px solid #141414; border-radius: 24px; box-shadow: 10px 10px 0 #141414; }
  .art { flex: 0 1 600px; min-height: 0; }
  .art svg { display: block; width: 100%; height: 100%; overflow: visible; font-family: "DM Sans", sans-serif; font-weight: 700; }
  .frame { flex: 0 1 620px; min-height: 0; border-radius: 34px; overflow: hidden; border: 4px solid #141414; box-shadow: 12px 12px 0 #141414; }
  .frame img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .brand { position: absolute; left: ${SAFE.left}px; top: 110px; z-index: 5; display: flex; align-items: center; gap: 22px; font: 400 54px "Anton", sans-serif; letter-spacing: 1px; }
  .brand img { width: 92px; height: 92px; }
  .progress { position: absolute; left: 0; top: 0; z-index: 5; width: 100%; height: 12px; background: #2438a6; transform-origin: left; }
  .blob2 { position: absolute; width: 900px; height: 900px; right: -360px; bottom: -380px; border-radius: 50%; background: var(--accent); opacity: .12; }
  .ring { position: absolute; width: 420px; height: 420px; right: -80px; bottom: 60px; border-radius: 50%; border: 26px dashed var(--accent); opacity: .16; }
  #stage { position: absolute; inset: 0; }
  #alarm { position: absolute; inset: 0; z-index: 4; background: #dc2626; opacity: 0; pointer-events: none; }
  .cap { position: absolute; left: ${SAFE.left}px; right: ${SAFE.right}px; bottom: ${SAFE.bottom}px; z-index: 6; text-align: center; visibility: hidden; font: 700 62px/1.35 "DM Sans", "Noto Devanagari", sans-serif; }
  .cw { display: inline-block; opacity: 0; background: #ffffff; border-radius: 14px; padding: 0 14px; }
  .cw.key { background: #facc15; border: 4px solid #141414; font-size: 74px; }
</style>
</head>
<body>
  <div id="root" data-composition-id="reel" data-start="0" data-width="1080" data-height="1920" data-duration="${duration}">
    <div id="stage">${scenes.map(sceneHtml).join('')}</div>
    <div id="alarm"></div>
    ${captions}
    <div class="progress"></div>
    <div class="brand"><img src="assets/logo.svg" alt=""><span>${esc(site.toUpperCase())}</span></div>
    ${sounds}
    <audio id="voice" data-start="0" data-duration="${duration}" data-track-index="2" data-volume="1" src="voice.wav"></audio>
    ${music ? `<audio id="music" data-start="0" data-duration="${duration}" data-track-index="3" data-volume="0.1" src="${esc(music)}"></audio>` : ''}
  </div>
  <script>
    const scenes = ${JSON.stringify(scenes.map((s) => ({ start: s.start, duration: s.duration })))};
    const tl = gsap.timeline({ paused: true });
    const cues = ${JSON.stringify(cues)};
    const caps = document.querySelectorAll(".cap");
    cues.groups.forEach((times, i) => {
      tl.set(caps[i], { visibility: "visible" }, times[0]);
      if (cues.groups[i + 1]) tl.set(caps[i], { visibility: "hidden" }, cues.groups[i + 1][0]);
      // Each word is already timed 100 ms ahead of the voice.
      caps[i].querySelectorAll(".cw").forEach((el, k) => tl.fromTo(el, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.08 }, times[k]));
    });
    cues.effects.forEach((e) => {
      if (e.type === "redlight") {
        // 2.5 flashes a second, under the limit of 3.
        for (let k = 0; k < Math.max(1, Math.floor(e.dur / 0.4)); k++) {
          tl.fromTo("#alarm", { opacity: 0 }, { opacity: 0.3, duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, e.at + k * 0.4);
        }
        return;
      }
      const step = e.type === "buzz" ? 0.034 : 0.05;
      const size = e.type === "buzz" ? 7 : 22;
      for (let k = 0; k * step < e.dur; k++) {
        tl.set("#stage", { x: k % 2 ? size : -size, y: k % 3 ? size / 2 : -size / 2 }, e.at + k * step);
      }
      tl.set("#stage", { x: 0, y: 0 }, e.at + e.dur);
    });
    scenes.forEach((s, i) => {
      const root = "#s" + i;
      tl.fromTo(root + " .in-blob", { scale: 0.6 }, { scale: 1.15, duration: s.duration, ease: "none" }, s.start);
      tl.fromTo(root + " .blob2", { x: 60, y: 60, scale: 0.9 }, { x: -90, y: -70, scale: 1.1, duration: s.duration, ease: "sine.inOut" }, s.start);
      tl.fromTo(root + " .ring", { rotation: 0 }, { rotation: 18 * s.duration, duration: s.duration, ease: "none" }, s.start);
      const q = (selector) => document.querySelectorAll(root + " " + selector);
      // Nothing sits still: the page slowly pushes in and the blob drifts.
      tl.fromTo(root + " .content", { scale: 1, transformOrigin: "40% 40%" }, { scale: 1.03, duration: s.duration, ease: "none" }, s.start);
      tl.fromTo(root + " .in-blob", { x: 0, y: 0 }, { x: -70, y: 60, duration: s.duration, ease: "sine.inOut", immediateRender: false }, s.start);
      // The hook must be readable on frame 1, so the first scene's first word never fades in.
      const words = [...q(".w")].slice(i ? 0 : 1);
      if (words.length) {
        tl.fromTo(words, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: i ? 0.08 : 0.22, ease: "back.out(1.8)" }, s.start + (i ? 0.1 : 0.15));
      }
      tl.fromTo(root + " .kicker", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "power1.inOut" }, s.start + 0.1);
      tl.fromTo(root + " .bar", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power3.out" }, s.start + (i ? 0.45 : 1));
      if (q("li.in, .frame.in").length) {
        tl.fromTo(q("li.in, .frame.in"), { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.14, ease: "back.out(1.5)" }, s.start + 0.5);
      }
      // Illustration hooks. "pop" appears (at data-at seconds, else in turn), "move" travels by data-x/data-y,
      // "ripple" rings once, "draw" strokes on, "drift" glides, "float" bobs.
      const num = (el, key, fallback) => (el.dataset[key] === undefined ? fallback : Number(el.dataset[key]));
      const pops = [...q(".art .pop")];
      const step = Math.min(0.8, (s.duration * 0.65) / (pops.length || 1));
      pops.forEach((el, k) => tl.fromTo(el, { scale: 0.6, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, s.start + num(el, "at", 0.25 + k * step)));
      q(".art .move").forEach((el) => tl.fromTo(el, { x: 0, y: 0 }, { x: num(el, "x", 0), y: num(el, "y", 0), duration: num(el, "dur", 1), ease: "power2.inOut" }, s.start + num(el, "at", 0)));
      q(".art .ripple").forEach((el) => tl.fromTo(el, { scale: 0.2, opacity: 1, transformOrigin: "50% 50%" }, { scale: 1.8, opacity: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, s.start + num(el, "at", 0)));
      q(".art .float").forEach((el, k) => {
        const half = 0.9 + (k % 3) * 0.15;
        tl.fromTo(el, { y: -10 }, { y: 10, duration: half, ease: "sine.inOut", yoyo: true, repeat: Math.max(0, Math.floor(s.duration / half) - 1) }, s.start);
      });
      document.querySelectorAll(root + " .art .draw").forEach((path, k) => {
        path.setAttribute("pathLength", "1");
        tl.fromTo(path, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, s.start + 0.2 + k * 0.09);
      });
      if (document.querySelector(root + " .art .drift")) {
        tl.fromTo(root + " .art .drift", { x: -28 }, { x: 28, duration: s.duration, ease: "sine.inOut" }, s.start);
      }
      if (document.querySelector(root + " .frame img")) {
        tl.fromTo(root + " .frame img", { scale: 1 }, { scale: 1.08, duration: s.duration, ease: "none" }, s.start);
      }
    });
    tl.fromTo(".progress", { scaleX: 0 }, { scaleX: 1, duration: ${duration}, ease: "none" }, 0);
    window.__timelines["reel"] = tl;
  </script>
</body>
</html>
`;
}
