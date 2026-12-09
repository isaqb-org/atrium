// Rewrites links to the live isaqb.org in Markdown content to relative links within the proposal,
// for every page a proposal generates. Links to pages it does not generate stay on the live site.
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

export default function rehypeSiteLinks() {
  return (tree, file) => {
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
