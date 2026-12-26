// usage: node compose.mjs <screenshots dir> <out dir>
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
const [, , SRC, OUT] = process.argv;
const font = 'file://' + path.resolve('montserrat.woff2');
const img = (f) => 'file://' + path.resolve(SRC, f);

const CSS = `
@font-face{font-family:M;src:url(${font}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{background:#fff;font-family:M,sans-serif;color:#091C24}
#c{display:inline-block;padding:32px;background:#F0F4F8}
.row{display:flex;gap:28px;align-items:flex-start}
.col{display:flex;flex-direction:column;gap:28px}
.fig{display:flex;flex-direction:column;gap:10px}
.lab{font-weight:700;font-size:20px;display:flex;align-items:baseline;gap:10px}
.lab small{font-weight:400;font-size:15px;color:#2B3A42}
.tag{display:inline-block;padding:3px 12px;border-radius:999px;background:#091C24;color:#fff;font-size:14px;font-weight:600}
.tag.o{background:linear-gradient(90deg,#F36321,#FDB619);color:#091C24}
.tag.t{background:#0E3C4C}
.frame{overflow:hidden;border-radius:10px;box-shadow:0 4px 14px rgba(9,28,36,.14);background:#fff}
.frame img{display:block}
.phone{border-radius:28px;border:8px solid #091C24}
.note{font-size:15px;color:#2B3A42;max-width:100%;line-height:1.45}
h2{font-size:26px;font-weight:700;margin-bottom:22px}
`;

// crop helper: show region (x,y,w,h) of an image at scale s
const crop = (f, { x = 0, y = 0, w, h, s = 1, cls = '' }) =>
  `<div class="frame ${cls}" style="width:${w * s}px;height:${h * s}px"><img src="${img(f)}" style="margin:${-y * s}px 0 0 ${-x * s}px;width:${w * s}px;height:auto"></div>`;
const fig = (label, sub, inner, tag = '') =>
  `<div class="fig"><div class="lab">${tag}${label}${sub ? ` <small>${sub}</small>` : ''}</div>${inner}</div>`;

const T = { today: '<span class="tag">today</span>', wave: '<span class="tag t">A · wave</span>', chev: '<span class="tag o">A2 · chevron</span>' };

const jobs = [];

// 1 seven directions
const dirs = [
  ['a-warm', 'A · Warm', 'Orange gradient, wave, pills, navy footer'],
  ['b-clear', 'B · Clear', 'Violet acts, orange points, flat and square'],
  ['c-bridge', 'C · Bridge', 'Teal panel cut at the 24° of the logo'],
  ['d-timetable', 'D · Timetable', 'The home page as a departure board'],
  ['e-layers', 'E · Layers', 'Full-width bands, one orange “open layer”'],
  ['f-planes', 'F · Planes', 'Flat planes of unequal size, rails on the joints'],
  ['g-norm', 'G · Norm', 'Set like the standard it publishes'],
];
jobs.push({
  out: 'seven-directions.jpg',
  html: `<div class="col">${[dirs.slice(0, 4), dirs.slice(4)]
    .map((r) => `<div class="row">${r.map(([id, n, s]) => fig(n, '', crop(`r1-${id}.jpg`, { w: 1440, h: 860, s: 0.27 })) .replace('</div><div class="frame', `</div><div class="note">${s}</div><div class="frame`)).join('')}</div>`)
    .join('')}</div>`,
});

// 2 wave vs chevron, home desktop
jobs.push({
  out: 'wave-vs-chevron-home-desktop.jpg',
  html: `<div class="row">${fig('', '', crop('wave-home-desktop.jpg', { w: 1440, h: 760, s: 0.5 }), T.wave)}${fig('', '', crop('chevron-home-desktop.jpg', { w: 1440, h: 760, s: 0.5 }), T.chev)}</div>`,
});

// 3 today / wave / chevron, home mobile
jobs.push({
  out: 'home-mobile-today-wave-chevron.jpg',
  html: `<div class="row">${[['today-home-mobile.jpg', T.today], ['wave-home-mobile.jpg', T.wave], ['chevron-home-mobile.jpg', T.chev]]
    .map(([f, t]) => fig('', '', crop(f, { w: 780, h: 1688, s: 0.36, cls: 'phone' }), t)).join('')}</div>`,
});

// 4 title band, foundation page
jobs.push({
  out: 'title-band-wave-vs-chevron.jpg',
  html: `<div class="col">${fig('', 'title band of an inner page', crop('wave-foundation-desktop.jpg', { w: 1440, h: 330, s: 0.62 }), T.wave)}${fig('', 'same page, same content', crop('chevron-foundation-desktop.jpg', { w: 1440, h: 330, s: 0.62 }), T.chev)}</div>`,
});

// 5 footer
jobs.push({
  out: 'footer-wave-vs-chevron.jpg',
  html: `<div class="col">${fig('', 'footer', crop('wave-footer.jpg', { w: 1440, h: 478, s: 0.62 }), T.wave)}${fig('', 'footer: upper left corner cut at 24°, orange bar', crop('chevron-footer.jpg', { w: 1440, h: 508, s: 0.62 }), T.chev)}</div>`,
});

// 6 before/after desktop: home, foundation, faq
for (const p of ['home', 'foundation', 'faq']) {
  jobs.push({
    out: `today-vs-chevron-${p}-desktop.jpg`,
    html: `<div class="row">${fig('', '', crop(`today-${p}-desktop.jpg`, { w: 1440, h: 900, s: 0.5 }), T.today)}${fig('', '', crop(`chevron-${p}-desktop.jpg`, { w: 1440, h: 900, s: 0.5 }), T.chev)}</div>`,
  });
}
// 7 before/after mobile: foundation, faq
for (const p of ['foundation', 'faq']) {
  jobs.push({
    out: `today-vs-chevron-${p}-mobile.jpg`,
    html: `<div class="row">${fig('', '', crop(`today-${p}-mobile.jpg`, { w: 780, h: 1688, s: 0.4, cls: 'phone' }), T.today)}${fig('', '', crop(`chevron-${p}-mobile.jpg`, { w: 780, h: 1688, s: 0.4, cls: 'phone' }), T.chev)}</div>`,
  });
}
// 8 anatomy of the home page
jobs.push({
  out: 'home-anatomy-today-vs-chevron.jpg',
  html: `<div class="row">${fig('', 'whole home page', crop('today-home-full.jpg', { w: 1440, h: 6520, s: 0.2 }), T.today)}${fig('', 'whole home page', crop('chevron-home-full.jpg', { w: 1440, h: 6439, s: 0.2 }), T.chev)}</div>`,
});

fs.mkdirSync(OUT, { recursive: true });
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--allow-file-access-from-files'] });
for (const j of jobs) {
  const p = await b.newPage();
  await p.setViewport({ width: 3000, height: 2000, deviceScaleFactor: 1 });
  const file = path.resolve(OUT, '.tmp.html');
  fs.writeFileSync(file, `<!doctype html><meta charset=utf-8><style>${CSS}</style><div id=c>${j.html}</div>`);
  await p.goto('file://' + file, { waitUntil: 'networkidle0' });
  await p.evaluate(() => document.fonts.ready);
  const el = await p.$('#c');
  await el.screenshot({ path: path.join(OUT, j.out), type: 'jpeg', quality: 85 });
  console.log('ok', j.out);
  await p.close();
  fs.unlinkSync(file);
}
await b.close();
