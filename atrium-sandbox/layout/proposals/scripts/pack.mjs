// Packs dist/ for Netlify Drop: isaqb-prototype.zip with index.html at its top level. Files of the snapshot that no page
// uses stay out, which keeps the zip small. The zip holds content of the private snapshot: never commit it.
import { readdirSync, readFileSync, cpSync, rmSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const dist = path.resolve('dist');
const tmp = path.resolve('.pack');
const zip = path.resolve('isaqb-prototype.zip');
if (!existsSync(path.join(dist, 'index.html'))) throw new Error('No dist/: run the build first.');
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(dist);
const used = new Set();
for (const f of files.filter((x) => /\.(html|css|js|json)$/.test(x) && !x.startsWith(path.join(dist, 'assets'))))
  for (const m of readFileSync(f, 'utf8').matchAll(/\/assets\/[^"'()<>\\]+/g))
    for (const u of m[0].replace(/&amp;/g, '&').split(/,?\s+(?=\/)|\s+\d+(?:\.\d+)?[wx]\b,?/)) { try { used.add(decodeURIComponent(u.split(/[?#]/)[0].trim())); } catch { used.add(u); } }

rmSync(tmp, { recursive: true, force: true });
rmSync(zip, { force: true });
let left = 0;
for (const f of files) {
  const rel = path.relative(dist, f);
  if (path.basename(f) === '.DS_Store') continue;
  if (rel.startsWith(`assets${path.sep}`) && !used.has(`/${rel.split(path.sep).join('/')}`.normalize('NFC')) && !used.has(`/${rel.split(path.sep).join('/')}`)) { left++; continue; }
  cpSync(f, path.join(tmp, rel), { recursive: true });
}
execFileSync('zip', ['-qrX', zip, '.'], { cwd: tmp });
const n = walk(tmp).length;
if (!process.argv.includes('--keep')) rmSync(tmp, { recursive: true, force: true });
console.log(`${zip}\n${(statSync(zip).size / 1e6).toFixed(1)} MB, ${n} files; ${left} unused assets left out`);
