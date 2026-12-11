// Checks every internal link and asset reference in dist/ (after `npm run build`).
// Reports links that point to pages or files the build does not contain. External links are not fetched.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const pages = [];
const walk = (d) => readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p);
  else if (e.name.endsWith('.html')) pages.push(p);
});
walk(dist);

const exists = (url) => {
  const clean = decodeURIComponent(url.split('#')[0].split('?')[0]);
  const p = path.join(dist, clean);
  if (existsSync(p) && statSync(p).isFile()) return true;
  return existsSync(path.join(p, 'index.html'));
};

const broken = new Map();
let n = 0;
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const pageUrl = '/' + path.relative(dist, path.dirname(file)).split(path.sep).join('/') + '/';
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:|#|javascript:|\/\/)/.test(raw)) continue;
    n++;
    const abs = new URL(raw, `http://x${pageUrl}`).pathname;
    if (!exists(abs)) {
      const k = `${abs}`;
      if (!broken.has(k)) broken.set(k, new Set());
      broken.get(k).add(pageUrl);
    }
  }
}
for (const [target, from] of [...broken].sort()) {
  const list = [...from];
  console.log(`${target}  ← ${list.slice(0, 3).join(', ')}${list.length > 3 ? ` (+${list.length - 3})` : ''}`);
}
console.log(`\n${pages.length} pages, ${n} internal links and assets checked, ${broken.size} broken targets`);
process.exitCode = broken.size ? 1 : 0;
