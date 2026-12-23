// Removes stock photos (see stock-photos.mjs) and rewrites links to the live isaqb.org in Markdown content to relative links within the proposal,
// for every page a proposal generates. Links to pages it does not generate stay on the live site.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { CONTENT_DIR } from './content-dir.mjs';
import { isStockPhoto } from './stock-photos.mjs';
import { localRoute, relativeLink, providerRoute, partnerRoute, certBodyRoute } from './routes.mjs';

function routeOf(file) {
  const fm = file.data?.astro?.frontmatter ?? {};
  const p = String(file.path ?? file.history?.[0] ?? '');
  const slug = p.split('/').pop()?.replace(/\.md$/, '');
  if (p.includes('/content/providers/')) return providerRoute(slug);
  if (p.includes('/content/academic-partners/')) return partnerRoute(slug);
  if (p.includes('/content/cert-bodies/')) return certBodyRoute(slug);
  return fm.route ?? '/';
}

function visit(node, fn) {
  fn(node);
  for (const c of node.children ?? []) visit(c, fn);
}

function mapHref(from, href) {
  const to = localRoute(href);
  if (to) return { href: relativeLink(from, to) };
  if (href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/assets/')) {
    // a live-site path the proposals do not generate (often an old URL the live site redirects)
    return { href: `https://www.isaqb.org${href}`, external: true };
  }
  return { href, external: /^https?:/.test(href) };
}

const isBlank = (n) =>
  (n.type === 'text' && !n.value.trim()) || (n.type === 'element' && n.tagName === 'br');

/** true for a picture that the snapshot names but does not hold */
const isMissing = (src) => typeof src === 'string' && src.startsWith('/assets/') && !existsSync(path.join(CONTENT_DIR, decodeURIComponent(src)));

/** Removes stock photos and missing pictures, then links, paragraphs and figures they leave empty. */
function dropStockPhotos(node) {
  if (!node.children) return;
  node.children = node.children.filter((c) => {
    if (c.type === 'element' && c.tagName === 'img' && (isStockPhoto(c.properties?.src) || isMissing(c.properties?.src))) return false;
    if (c.type === 'raw' && typeof c.value === 'string') {
      c.value = c.value.replace(/<img\b[^>]*\bsrc="([^"]*)"[^>]*>/gi, (tag, src) => (isStockPhoto(src) ? '' : tag));
    }
    dropStockPhotos(c);
    const emptied = c.type === 'element' && ['a', 'p', 'figure', 'picture'].includes(c.tagName) && c.children.every(isBlank);
    return !emptied;
  });
}

/** European languages only (decided 2026-12-17): links to documents in Chinese, and Chinese in the list of languages. */
function dropChinese(node) {
  node.children = node.children?.filter((c) => !(c.type === 'element' && c.tagName === 'a' && /^中文/.test(textOf(c))));
  if (node.type === 'text') node.value = node.value.replace('German, Chinese, Italian', 'German, Italian');
  node.children?.forEach(dropChinese);
}
const textOf = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(textOf).join('')).trim();

export default function rehypeSiteLinks() {
  return (tree, file) => {
    dropStockPhotos(tree);
    dropChinese(tree);
    const from = routeOf(file);
    visit(tree, (node) => {
      if (node.type === 'raw' && typeof node.value === 'string') {
        // raw HTML blocks in the Markdown (Gutenberg leftovers)
        node.value = node.value.replace(/href="([^"]*)"/g, (_, h) => `href="${mapHref(from, h).href}"`);
        return;
      }
      if (node.type !== 'element' || node.tagName !== 'a') return;
      const href = node.properties?.href;
      if (typeof href !== 'string') return;
      const m = mapHref(from, href);
      node.properties.href = m.href;
      if (m.external) node.properties.rel = ['noopener'];
    });
  };
}
