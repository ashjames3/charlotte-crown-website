// Runs before every build (locally and on Netlify). If someone breaks a data file
// while editing on GitHub, the build stops here with a plain-English message and
// the live site stays on the last good version.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dataDir = path.join(root, 'src/data');
const pub = path.join(root, 'public');
let errors = 0;
const fail = (msg) => { errors++; console.error('✗ ' + msg); };

const data = {};
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith('.json'))) {
  try { data[f] = JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8')); }
  catch (e) { fail(`src/data/${f} is not valid JSON — look for a missing comma or quote. (${e.message})`); }
}

const checkImage = (file, where) => {
  if (!file) return;
  if (/^https?:/.test(file)) return;
  if (!fs.existsSync(path.join(pub, file))) fail(`${where}: image "${file}" not found. Upload it to public${path.dirname(file)}/`);
};

const catIds = new Set((data['member-categories.json'] ?? []).map((c) => c.id));
(data['members.json'] ?? []).forEach((p, i) => {
  if (!Array.isArray(p.categories) || !p.categories.length) fail(`src/data/members.json (${p.name ?? '#' + (i + 1)}): needs "categories", e.g. ["real-estate"]`);
  else p.categories.forEach((c) => { if (!catIds.has(c)) fail(`src/data/members.json (${p.name}): unknown category "${c}". Use one of: ${[...catIds].join(', ')}`); });
});
for (const f of ['board.json', 'members.json']) {
  (data[f] ?? []).forEach((p, i) => {
    if (!p.name) fail(`src/data/${f} entry #${i + 1} has no "name"`);
    checkImage(p.photo, `src/data/${f} (${p.name})`);
    if (p.website && !/^https?:\/\//.test(p.website)) fail(`src/data/${f} (${p.name}): website must start with http:// or https://`);
  });
}
(data['sponsors.json'] ?? []).forEach((s) => checkImage(s.logo, `src/data/sponsors.json (${s.name})`));
(data['gallery.json'] ?? []).forEach((g) => { checkImage(g.src, 'src/data/gallery.json'); checkImage(g.poster, 'src/data/gallery.json'); });
(data['committees.json'] ?? []).forEach((c) => checkImage(c.photo, `src/data/committees.json (${c.name})`));

const evDir = path.join(root, 'src/content/events');
for (const f of fs.readdirSync(evDir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))) {
  const src = fs.readFileSync(path.join(evDir, f), 'utf8');
  const fm = src.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) { fail(`src/content/events/${f} must start with a --- block`); continue; }
  for (const key of ['title', 'start', 'summary']) if (!new RegExp(`^${key}:`, 'm').test(fm[1])) fail(`src/content/events/${f} is missing "${key}:"`);
  const img = fm[1].match(/^image:\s*"?([^"\n]+)"?/m); if (img) checkImage(img[1].trim(), `src/content/events/${f}`);
}

if (errors) { console.error(`\n${errors} problem(s) found. Fix them and commit again.`); process.exit(1); }
console.log('✓ Site data looks good');
