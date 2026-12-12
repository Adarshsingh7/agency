// Picks which areas (and which topic per area) the next run should write for.
// Rotation: least-recently-covered area first, so over time every area in
// areas.json gets covered. Topic: the one used least for that area, avoiding
// repeats inside one run. Pure and deterministic - no network.
//
//   node automation/blogs/pick-targets.mjs [count]   -> JSON on stdout
import { readFileSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dir = dirname(fileURLToPath(import.meta.url));
const { areas, topics } = JSON.parse(readFileSync(join(dir, 'areas.json'), 'utf8'));
const state = JSON.parse(readFileSync(join(dir, 'state.json'), 'utf8'));

const count = Math.max(1, Math.min(Number(process.argv[2]) || 3, areas.length));

const stat = (id) => state.areas?.[id] ?? { count: 0, last: null, topics: {} };

const ranked = [...areas].sort((a, b) => {
  const sa = stat(a.id);
  const sb = stat(b.id);
  // Never-covered first, then oldest, then fewest posts, then list order.
  if (!sa.last !== !sb.last) return sa.last ? 1 : -1;
  if (sa.last !== sb.last) return sa.last < sb.last ? -1 : 1;
  if (sa.count !== sb.count) return sa.count - sb.count;
  return areas.indexOf(a) - areas.indexOf(b);
});

const usedTopics = new Set();
const base = state.posts ?? 0;
const geoSlots = [];
for (let i = 0; i < count; i++) if ((base + i) % 2 === 0) geoSlots.push(i); // 50% area-targeted
const geoAreas = ranked.slice(0, geoSlots.length);

const topicFor = (usedByArea) =>
  [...topics].sort((a, b) => {
    const pa = usedTopics.has(a.id) ? 1 : 0;
    const pb = usedTopics.has(b.id) ? 1 : 0;
    if (pa !== pb) return pa - pb;
    return (usedByArea[a.id] ?? 0) - (usedByArea[b.id] ?? 0);
  })[0];

const targets = [];
let g = 0;
for (let i = 0; i < count; i++) {
  if (geoSlots.includes(i)) {
    const area = geoAreas[g++];
    const topic = topicFor(stat(area.id).topics ?? {});
    usedTopics.add(topic.id);
    targets.push({ mode: 'geo', area, topic });
  } else {
    const topic = topicFor(state.areas?.global?.topics ?? {});
    usedTopics.add(topic.id);
    targets.push({ mode: 'general', area: { id: 'global', country: 'none (area-neutral)' }, topic });
  }
}

const out = JSON.stringify({ targets, usedKeywords: state.keywords ?? [], usedSlugs: Object.values(state.areas ?? {}).flatMap((a) => a.slugs ?? []) }, null, 2);
console.log(out);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `targets<<EOF\n${out}\nEOF\n`);
