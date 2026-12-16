/* Run with: node tools/check.js
   Finds typing mistakes in the data files, broken links between pages,
   and links that must never be on this public site. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const problems = [];
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const walk = dir => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap(e => {
  if (e.name.startsWith('.') || e.name === 'node_modules') return [];
  const f = dir ? dir + '/' + e.name : e.name;
  return e.isDirectory() ? walk(f) : [f];
});
const files = walk('');
const pages = files.filter(f => f.endsWith('.html'));

/* 1. Data files load and have the right shape */
global.window = {};
for (const f of ['site-data', 'schedule-data', 'resources-data']) {
  try { require(path.join(ROOT, 'assets/js', f + '.js')); } catch (e) { problems.push(`assets/js/${f}.js has a typing mistake: ${e.message}`); }
}
const { SITE, SCHEDULE, RESOURCES } = window;
const isUrl = u => /^https:\/\/\S+$/.test(u || '');
if (SITE) {
  for (const [k, l] of Object.entries(SITE.links)) if (!(l.url === null ? l.pending : isUrl(l.url))) problems.push(`Link "${k}" in site-data.js needs an https address, or null with "pending" text`);
  for (const [k, f] of Object.entries(SITE.figures)) if (!['confirmed', 'pending'].includes(f.status) || !f.value || !isUrl(f.url)) problems.push(`Figure "${k}" in site-data.js needs a value, an https source, and a status of confirmed or pending`);
}
for (const e of SCHEDULE || []) {
  if (e.date !== null && !(/^\d{4}-\d{2}-\d{2}$/.test(e.date) && !isNaN(new Date(e.date + 'T12:00:00')))) problems.push(`Schedule "${e.title}": the date must look like 2027-02-03, or be null`);
  if (!Array.isArray(e.roles) || !e.roles.length) problems.push(`Schedule "${e.title}": add at least one role`);
  if (SITE && e.link && !isUrl(e.link) && !SITE.links[e.link]) problems.push(`Schedule "${e.title}": link "${e.link}" is not in site-data.js`);
}
for (const r of RESOURCES || []) if (!r.title || !r.topic || !(isUrl(r.url) || /^mailto:/.test(r.url || ''))) problems.push(`Resource "${r.title}": needs a title, a topic, and an https or mailto address`);

/* 2. Links between pages */
const ids = {};
for (const p of pages) ids[p] = new Set([...read(p).matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
const checkLink = (from, href) => {
  if (/^(https?:|mailto:|tel:|data:)/.test(href)) return;
  const [file, hash] = href.split('#');
  const target = file ? path.posix.normalize(path.posix.join(path.posix.dirname(from), file)) : from;
  if (!fs.existsSync(path.join(ROOT, target))) problems.push(`${from}: link to missing file ${href}`);
  else if (hash && ids[target] && !ids[target].has(hash)) problems.push(`${from}: link to missing section ${href}`);
};
for (const p of pages) for (const m of read(p).replace(/<script>[\s\S]*?<\/script>/g, '').matchAll(/\s(?:href|src)="([^"]+)"/g)) checkLink(p, m[1]);
for (const a of (SITE && SITE.announcements) || []) checkLink('index.html', a.href);
for (const e of SCHEDULE || []) if (e.page) checkLink('index.html', e.page);
/* Every page in the left pane exists, and every page is in the left pane */
const menu = [...read('assets/js/site.js').split('var NAV = [')[1].split('];')[0].matchAll(/"([\w./-]+\.html)"/g)].map(m => m[1]);
for (const m of menu) if (!pages.includes(m)) problems.push(`The menu in site.js links to a missing page: ${m}`);
for (const p of pages) if (p !== '404.html' && !menu.includes(p)) problems.push(`${p} is not in the menu in site.js`);

/* 3. Never public */
const BANNED = [
  [/https?:\/\/[\w.-]*zoom\.us\//i, 'a Zoom link'],
  [/[?&]pwd=/i, 'a meeting passcode'],
  [/https?:\/\/[\w.]*taxslayer\.com\/[^\s"']*(sidn|source=|fsa)/i, 'a TaxSlayer self-filing (FSA) link'],
  [/\b\d{3}-\d{2}-\d{4}\b/, 'a number shaped like a Social Security number']
];
for (const f of files.filter(f => /\.(html|js|css|md)$/.test(f) && f !== 'tools/check.js')) {
  for (const [re, what] of BANNED) if (re.test(read(f))) problems.push(`${f} contains ${what}. This site is public. Remove it now, and tell the coordinator: the old version stays in the history`);
}

if (problems.length) { console.error(problems.length + ' problem(s):\n- ' + problems.join('\n- ')); process.exit(1); }
console.log(`OK: ${pages.length} pages, ${(SCHEDULE || []).length} schedule items, ${(RESOURCES || []).length} resources.`);
