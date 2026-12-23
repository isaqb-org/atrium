// The routes every proposal serves, below its own prefix (/d-timetable/…).
// They follow the live site's URLs, so links in the content keep working.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { CONTENT_DIR } from './content-dir.mjs';

const LIVE_HOSTS = new Set(['www.isaqb.org', 'isaqb.org']);

/** Pages with a page component of their own in every proposal (not rendered by Page.astro). */
export const DEDICATED = {
  home: '/',
  finder: '/trainings/find-a-training/',
  providers: '/trainings/accredited-training-providers/',
  partners: '/partners/academic-partners/',
  partnersHub: '/partners/',
  faq: '/faq/',
  way: '/certifications/your-way/',
  blog: '/blog/',
  news: '/news/',
};

/** Pages of the live site that the relaunch drops (decided 2026-12-17: the literature page). No page, no menu entry, no search hit. */
export const REMOVED = new Set(['/certifications/recommended-literature/']);
export const isRemoved = (url) => {
  try { return REMOVED.has(new URL(url, 'https://www.isaqb.org').pathname); } catch { return false; }
};

export const providerRoute = (slug) => `/isaqbproviders/${slug}/`;
export const partnerRoute = (slug) => `/partners/academic-partners/${slug}/`;
export const certBodyRoute = (slug) => `/partner/${slug}/`;
export const faqRoute = (slug) => `/faq/${slug}/`;

function frontmatterField(file, field) {
  const text = readFileSync(file, 'utf8');
  const m = text.match(new RegExp(`^${field}:\\s*(.+)$`, 'm'));
  return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : undefined;
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : d.name.endsWith('.md') ? [path.join(dir, d.name)] : [],
  );
}

let cache;
/** Every route a proposal generates, without the proposal prefix. */
export function knownRoutes() {
  if (cache) return cache;
  const routes = new Set(Object.values(DEDICATED));
  for (const f of walk(path.join(CONTENT_DIR, 'content', 'pages'))) routes.add(frontmatterField(f, 'route') ?? '/');
  for (const f of walk(path.join(CONTENT_DIR, 'content', 'providers'))) routes.add(providerRoute(path.basename(f, '.md')));
  for (const f of walk(path.join(CONTENT_DIR, 'content', 'academic-partners'))) routes.add(partnerRoute(path.basename(f, '.md')));
  for (const f of walk(path.join(CONTENT_DIR, 'content', 'cert-bodies'))) routes.add(certBodyRoute(path.basename(f, '.md')));
  for (const kind of ['blog', 'news']) for (const f of walk(path.join(CONTENT_DIR, 'content', kind))) routes.add(frontmatterField(f, 'route'));
  for (const r of REMOVED) routes.delete(r);
  cache = routes;
  return routes;
}

/**
 * Maps a live isaqb.org URL to a route of the proposals, or undefined if no proposal serves it.
 * Keeps query and hash.
 */
export function localRoute(url) {
  let u;
  try {
    u = new URL(url, 'https://www.isaqb.org');
  } catch {
    return undefined;
  }
  if (!LIVE_HOSTS.has(u.hostname)) return undefined;
  if (u.pathname.startsWith('/de/') || u.pathname.startsWith('/wp-')) return undefined;
  let p = u.pathname.endsWith('/') ? u.pathname : `${u.pathname}/`;
  // the FAQ entry on books takes the place of the literature page (public/_redirects does the same for typed addresses)
  if (REMOVED.has(p)) return faqRoute('which-books');
  // the live site's FAQ topics are pages of their own; here they are headings on the one FAQ page
  const topic = p.match(/^\/faq\/([^/]+)\/$/);
  if (topic) return `/faq/#${topic[1]}`;
  if (!knownRoutes().has(p)) return undefined;
  return p + u.hash;
}

/** A link from route `from` to route `to`, relative, so it works below any proposal prefix. */
export function relativeLink(from, to) {
  const [toPath, hash = ''] = to.split('#');
  let rel = path.posix.relative(from, toPath);
  rel = rel === '' ? './' : `${rel}/`;
  return hash ? `${rel}#${hash}` : rel;
}
