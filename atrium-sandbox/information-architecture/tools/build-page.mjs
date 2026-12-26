// Builds ia-draft.html, a self-contained web page of ia-draft.md with the site map inlined.
// Needs the npm package "marked". Run from atrium-sandbox/information-architecture:
//   MARKED=/path/to/node_modules/marked/lib/marked.esm.js node tools/build-page.mjs
import fs from 'node:fs';

const { marked } = await import(process.env.MARKED ?? 'marked');
const dir = new URL('..', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, dir), 'utf8');

let md = read('ia-draft.md').replace(/^---[\s\S]*?---\s*/, '');
md = md.replace(/^# .*\n/, '');                                     // the title goes into the page head
md = md.replace(/!\[Proposed site map[\s\S]*?The same structure as text:\*\n/,
  'The diagram at the top of this page shows the proposed structure. The same structure as text:\n');
md = md.replace(/\]\(\.\.\/\.\.\/(sys42\/[^)]+)\)/g, '](https://github.com/isaqb-org/atrium/blob/main/$1)');

const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const toc = [];
const renderer = {
  heading({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const id = slug(text.replace(/^\d+(\.\d+)?\.?\s*/, ""));
    if (depth === 2) toc.push({ id, text: text.replace(/^\d+\.\s*/, '').replace(/"|&quot;/g, '') });
    return `<h${depth} id="${id}">${text}</h${depth}>\n`;
  },
  table(t) { return `<div class="scroll">${marked.Renderer.prototype.table.call(this, t)}</div>`; },
  link({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens);
    const ext = /^https?:/.test(href);
    return `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
  },
};
marked.use({ renderer, gfm: true });
const body = marked.parse(md);

const svg = read('sitemap-proposed.svg')
  .replace(/ width="\d+" height="\d+"/, '')
  .replace('<svg ', '<svg class="map" ');

const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Information architecture of isaqb.org — draft</title>
<meta name="claude:search" content="A draft information architecture for the relaunched isaqb.org website: audiences and tasks, content inventory, a proposed site map diagram, navigation, labels, metadata, search and address rules, with the decisions still open. Reads like a design document or IA specification with a sitemap tree.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light dark;
 --bg:light-dark(#FBF8F3,#0C1A20);--ink:light-dark(#091C24,#ECF1F2);--body:light-dark(#2B3A42,#C9D3D6);
 --mist:light-dark(#F4EEE5,#15272F);--line:light-dark(#E2D9CC,#26404A);--teal:#0E3C4C;--link:light-dark(#0E3C4C,#8FD0E0);--orange:#FD9800}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--body);font:16.5px/1.6 Montserrat,"Helvetica Neue",Arial,sans-serif;overflow-x:clip}
pre,.scroll{overflow-x:auto}.scroll a{flex:none}code{overflow-wrap:anywhere}html{scroll-padding-top:72px}
header{background:var(--teal);color:#fff;padding:44px 20px 0}
.wrap{max-width:1240px;margin:0 auto}
.eyebrow{margin:0 0 8px;font-weight:600;color:#fff;opacity:.85;font-size:15px}
h1{margin:0;font-size:clamp(32px,5vw,50px);line-height:1.05;font-weight:800;color:#fff;max-width:20ch}
.lead{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:28px 48px;padding:26px 0 34px;font-size:17px}
.lead p{margin:0 0 10px;color:#E3ECEE}
.lead b{color:#fff}
.open{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.open li{display:flex;gap:10px;align-items:baseline;color:#E3ECEE;font-size:15px}
.chip{flex:none;background:var(--orange);color:#091C24;font-weight:700;font-size:12px;border-radius:11px;padding:2px 9px}
.figure{background:#fff;border-radius:10px 10px 0 0;padding:clamp(8px,2vw,22px);box-shadow:0 -1px 0 rgba(0,0,0,.05)}
.map{display:block;width:100%;height:auto}
figcaption{font-size:13px;color:#5B6A72;padding:8px 4px 0}
nav{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
nav .scroll{display:flex;gap:4px;white-space:nowrap;padding:6px 16px;max-width:1240px;margin:0 auto}
nav a{color:var(--ink);text-decoration:none;font-size:14px;font-weight:600;padding:10px 10px;border-radius:6px}
nav a:hover,nav a:focus-visible{background:var(--mist)}
main{padding:12px 20px 60px}
article{max-width:860px;margin:0 auto}
h2{font-size:clamp(24px,3vw,30px);line-height:1.15;color:var(--ink);margin:52px 0 14px;font-weight:800}
h3{font-size:20px;color:var(--ink);margin:32px 0 10px}
p,li{max-width:70ch}
a{color:var(--link);text-decoration-thickness:2px;text-underline-offset:3px}
strong{color:var(--ink)}
table{border-collapse:collapse;width:100%;font-size:15px;margin:14px 0 22px}
th{text-align:left;color:var(--ink);background:var(--mist);font-weight:700}
th,td{padding:9px 12px;border-bottom:1px solid var(--line);vertical-align:top}
pre{background:var(--mist);padding:16px 18px;border-radius:8px;font-size:13.5px;line-height:1.45}
code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.9em}
:not(pre)>code{background:var(--mist);padding:1px 5px;border-radius:4px}
footer{border-top:1px solid var(--line);padding:22px 20px 40px;font-size:13px;color:var(--body);text-align:center}
:focus-visible{outline:3px solid var(--orange);outline-offset:3px}
@media(max-width:900px){.lead{grid-template-columns:minmax(0,1fr)}nav{position:static}}
@media(max-width:600px){table{font-size:13px}}
</style>
</head>
<body>
<header>
 <div class="wrap">
  <p class="eyebrow">atrium · draft for the product owners · 26 December 2026</p>
  <h1>Information architecture of isaqb.org</h1>
  <div class="lead">
   <div>
    <p><b>Keep the structure, fix the words and the links.</b> The new site imported its tree from today's isaqb.org, and those addresses must keep working. This draft proposes no new addresses. It changes labels, the breadcrumb and cross-links.</p>
    <p>Four header entries lead to overview pages: Certifications, Trainings, Partners and Events. Help and news sit behind More; About us and the legal pages sit in the footer. Before launch, a text-only tree test of the core tasks shows whether people find their next step.</p>
   </div>
   <ul class="open" aria-label="Open decisions">
    <li><span class="chip">P1</span>Put Modules under the Advanced Level</li>
    <li><span class="chip">P2</span>Drop "CPSA" from labels inside Certifications</li>
    <li><span class="chip">P3</span>Give Events dated entries, or move it behind More</li>
    <li><span class="chip">P4</span>Rename the Resources hub "Help and documents"</li>
    <li><span class="chip">P5</span>Remove the two empty imported pages</li>
   </ul>
  </div>
  <figure class="figure" style="margin:0">
   ${svg}
   <figcaption>Proposed site map. Counts from the site repository, main f46014f, 23 Dec 2026. Labels in English; German follows the same tree.</figcaption>
  </figure>
 </div>
</header>
<nav aria-label="Sections"><div class="scroll">${toc.map((t) => `<a href="#${t.id}">${t.text}</a>`).join('')}</div></nav>
<main><article>
${body}
</article></main>
<footer>Draft, not decided. Source: <code>atrium-sandbox/information-architecture/ia-draft.md</code>; diagram from <code>tools/sitemap.mjs</code>.</footer>
</body>
</html>
`;
fs.writeFileSync(new URL('ia-draft.html', dir), page);
console.log('wrote ia-draft.html', page.length, 'bytes,', toc.length, 'sections');
