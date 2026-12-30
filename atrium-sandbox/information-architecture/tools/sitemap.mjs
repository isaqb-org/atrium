// Writes sitemap.svg: the site map of section 4 of ia-draft.md, with Montserrat embedded so it renders the same everywhere.
// Labels as in content/vocabulary.yml of the site repository (section 6).
// Run: node tools/sitemap.mjs   (from atrium-sandbox/information-architecture)
// Entry: [label, options], options: d = depth (0..2), tag = decision id, dashed = proposed/undecided,
// group = a group heading of the More panel (not a link), note = small grey second line.
import fs from 'node:fs';

const FONT = fs.readFileSync(new URL('../../../isaqb-brand-guide/assets/fonts/montserrat.woff2', import.meta.url)).toString('base64');

const C = { ink: '#091C24', body: '#2B3A42', teal: '#0E3C4C', orange: '#FD9800', page: '#FBF8F3', mist: '#F4EEE5', grey: '#5B6A72' };

const columns = [
  { title: 'Certifications', kind: 'header', items: [
    ['Your way to the certificate', { note: 'start here, credit planner' }],
    ['Levels', { tag: 'P2' }],
    ['Foundation Level (CPSA-F)', { d: 1 }],
    ['Advanced Level (CPSA-A)', { d: 1, tag: 'P1', note: 'parent of Modules' }],
    ['Modules', { d: 2, note: '22, by 3 areas of competence' }],
    ['CPSA Examinations', { tag: 'P2' }],
    ['Foundation Level exam', { d: 1 }],
    ['Advanced Level exam', { d: 1 }],
    ['Certification bodies', { note: '12 profiles' }],
    ['Verify a certificate', { tag: 'P5', dashed: true, note: 'or remove the empty pages' }],
  ] },
  { title: 'Trainings', kind: 'header', items: [
    ['Find a CPSA training', { note: '~590 upcoming dates' }],
    ['Training providers', { note: '66 profiles' }],
  ] },
  { title: 'Partners', kind: 'header', items: [
    ['Training providers', { note: 'same list as in Trainings' }],
    ['Become a training provider', { d: 1 }],
    ['Academic partners', { note: '44 profiles' }],
    ['Become an academic partner', { d: 1 }],
  ] },
  { title: 'Events', kind: 'header', tag: 'P3', items: [
    ['Dated overview', { dashed: true, note: 'meetups, conferences' }],
  ] },
  { title: 'More', kind: 'more', items: [
    ['Help and documents', { group: true, tag: 'P4' }],
    ['FAQ', { note: '34 entries' }],
    ['Contact', {}],
    ['Downloads', { note: '52 documents' }],
    ['CPSA glossary', {}],
    ['Stay up to date', { group: true }],
    ['News', { note: '23 items' }],
    ['Blog', { note: '52 posts' }],
    ['Newsletter', {}],
    ['Log in', { sep: true }],
  ] },
  { title: 'Footer', kind: 'footer', items: [
    ['About us', {}],
    ['Association', { d: 1 }],
    ['Working groups', { d: 1 }],
    ['Community', { d: 1 }],
    ['Code of conduct', { d: 1 }],
    ['Legal', { group: true }],
    ['Imprint · Privacy policy', {}],
    ['Trademarks', {}],
    ['Status (status.isaqb.org)', {}],
    ['Log in', {}],
    ['Site', { group: true }],
    ['Brand guide · Quality', {}],
  ] },
];

const W = 1760, M = 30, GAP = 18, CW = (W - 2 * M - 5 * GAP) / 6;
const TOP = 210, HEAD = 52, ROW = 50, NOTE = 16, IND = 18;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const out = [];
const tag = (x, y, id) => `<g><rect x="${x}" y="${y}" width="34" height="22" rx="11" fill="${C.orange}"/><text x="${x + 17}" y="${y + 15.5}" text-anchor="middle" class="tag">${id}</text></g>`;

let maxY = 0;
columns.forEach((col, i) => {
  const x = M + i * (CW + GAP);
  const cx = x + CW / 2;
  // connector from Home (header entries) or from the bar (More, Footer)
  out.push(`<path class="wire" d="M${cx} 150V${TOP}"/>`);
  const fill = col.kind === 'header' ? C.teal : col.kind === 'more' ? C.ink : C.mist;
  const tc = col.kind === 'footer' ? C.ink : '#FFFFFF';
  out.push(`<rect x="${x}" y="${TOP}" width="${CW}" height="${HEAD}" rx="6" fill="${fill}"/>`);
  out.push(`<text x="${cx}" y="${TOP + 33}" text-anchor="middle" class="h" fill="${tc}">${esc(col.title)}</text>`);
  if (col.tag) out.push(tag(x + CW - 42, TOP + 15, col.tag));
  let y = TOP + HEAD + 16;
  const spineX = x + 10;
  let lastLinkY = null;
  for (const [label, o] of col.items) {
    const d = o.d ?? 0;
    const h = (o.note ? ROW + NOTE - 6 : ROW - 8);
    if (o.group) {
      out.push(`<rect x="${x}" y="${y}" width="${CW}" height="28" fill="${C.mist}"/>`);
      out.push(`<text x="${x + 12}" y="${y + 19}" class="g">${esc(label)}</text>`);
      if (o.tag) out.push(tag(x + CW - 42, y + 3, o.tag));
      y += 38; continue;
    }
    if (o.sep) { out.push(`<path d="M${x} ${y - 2}H${x + CW}" stroke="${C.grey}" stroke-width="1"/>`); y += 8; }
    const bx = x + 16 + d * IND, bw = CW - 16 - d * IND;
    // tree line
    const px = x + 8 + d * IND;
    out.push(`<path class="wire" d="M${px} ${y - (d ? 8 : 10)}V${y + h / 2}H${bx}"/>`);
    out.push(`<rect x="${bx}" y="${y}" width="${bw}" height="${h}" rx="5" fill="#FFFFFF" stroke="${o.dashed ? C.grey : C.ink}" stroke-width="1.4"${o.dashed ? ' stroke-dasharray="6 4"' : ''}/>`);
    out.push(`<text x="${bx + 10}" y="${y + 25}" class="${d === 0 ? 'l' : 'l2'}">${esc(label)}</text>`);
    if (o.note) out.push(`<text x="${bx + 10}" y="${y + 44}" class="n">${esc(o.note)}</text>`);
    if (o.tag) out.push(tag(bx + bw - 40, y + 8, o.tag));
    y += h + 10;
    lastLinkY = y;
  }
  maxY = Math.max(maxY, y);
});

// Home and the bar it opens into
const homeW = 200;
const top = [];
top.push(`<rect x="${(W - homeW) / 2}" y="54" width="${homeW}" height="52" rx="6" fill="${C.orange}"/>`);
top.push(`<text x="${W / 2}" y="87" text-anchor="middle" class="h" fill="${C.ink}">Home</text>`);
top.push(`<path class="wire" d="M${W / 2} 106V150"/>`);
const c0 = M + CW / 2, c5 = M + 5 * (CW + GAP) + CW / 2;
top.push(`<path class="wire" d="M${c0} 150H${c5}"/>`);
// brackets: header bar (4 entries + More) and footer
const hx1 = M, hx2 = M + 5 * (CW + GAP) - GAP;
top.push(`<rect x="${(hx1 + hx2) / 2 - 300}" y="178" width="600" height="20" fill="#FFFFFF"/>`);
top.push(`<rect x="${c5 - 95}" y="178" width="190" height="20" fill="#FFFFFF"/>`);
top.push(`<text x="${(hx1 + hx2) / 2}" y="192" text-anchor="middle" class="cap">HEADER — plain links to overview pages, then the More panel</text>`);
top.push(`<text x="${c5}" y="192" text-anchor="middle" class="cap">FOOTER — every page</text>`);

// utilities strip and legend
const uy = maxY + 20;
const util = [];
util.push(`<rect x="${M}" y="${uy}" width="${W - 2 * M}" height="46" rx="6" fill="${C.page}" stroke="${C.mist}" stroke-width="2"/>`);
util.push(`<text x="${M + 16}" y="${uy + 29}" class="l2"><tspan font-weight="700">On every page:</tspan>  search (/ or Ctrl+K) · language switch EN / DE · breadcrumb below Home · newsletter band · Log in in More and footer</text>`);
const ly = uy + 74;
util.push(`<rect x="${M}" y="${ly - 15}" width="22" height="18" rx="4" fill="${C.teal}"/><text x="${M + 32}" y="${ly}" class="n2">header entry, leads to an overview page</text>`);
util.push(`<rect x="${M + 330}" y="${ly - 15}" width="22" height="18" rx="4" fill="#FFF" stroke="${C.ink}" stroke-width="1.4"/><text x="${M + 362}" y="${ly}" class="n2">page on the site today</text>`);
util.push(`<rect x="${M + 560}" y="${ly - 15}" width="22" height="18" rx="4" fill="#FFF" stroke="${C.grey}" stroke-width="1.4" stroke-dasharray="5 3"/><text x="${M + 592}" y="${ly}" class="n2">proposed, not built</text>`);
util.push(`<rect x="${M + 770}" y="${ly - 15}" width="22" height="18" fill="${C.mist}"/><text x="${M + 802}" y="${ly}" class="n2">group heading, not a link</text>`);
util.push(tag(M + 1010, ly - 16, 'P1'));
util.push(`<text x="${M + 1054}" y="${ly}" class="n2">decision needed, see section 10</text>`);
util.push(`<text x="${W - M}" y="${ly + 30}" text-anchor="end" class="n">Site map of isaqb.org · information architecture, 30 Dec 2026 · brand guide 1.3 ch. 08 · labels from content/vocabulary.yml, in English</text>`);
const H = ly + 50;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Montserrat, 'Helvetica Neue', Arial, sans-serif" role="img" aria-labelledby="t d">
  <title id="t">Site map of isaqb.org</title>
  <desc id="d">Home leads to four header entries, Certifications, Trainings, Partners and Events, each a plain link to its overview page, and to the More panel with the groups Help and documents and Stay up to date plus Log in. About us, legal pages, the brand guide and the quality page are in the footer. Search, the language switch and the breadcrumb are on every page. Orange tags P1 to P5 mark the decisions listed in section 10 of the information architecture.</desc>
  <style>
    @font-face{font-family:Montserrat;src:url(data:font/woff2;base64,${FONT}) format('woff2');font-weight:100 900}
    .h{font-size:19px;font-weight:700}.l{font-size:15px;font-weight:700;fill:${C.ink}}.l2{font-size:14px;font-weight:500;fill:${C.ink}}
    .n{font-size:12px;fill:${C.grey}}.n2{font-size:13px;fill:${C.body}}.g{font-size:13px;font-weight:500;fill:${C.body}}
    .cap{font-size:12px;font-weight:700;letter-spacing:.08em;fill:${C.grey}}.tag{font-size:12px;font-weight:700;fill:${C.ink}}
    .wire{stroke:${C.grey};stroke-width:1.3;fill:none}
  </style>
  <rect width="${W}" height="${H}" fill="#FFFFFF"/>
  ${out.join('\n  ')}
  ${top.join('\n  ')}
  ${util.join('\n  ')}
</svg>
`;
fs.writeFileSync(new URL('../sitemap.svg', import.meta.url), svg);
console.log('wrote sitemap.svg', W, 'x', H);
