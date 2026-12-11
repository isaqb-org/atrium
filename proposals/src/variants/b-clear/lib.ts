// Helpers of proposal B "Clear": dates, labels, breadcrumbs, teasers from the home page Markdown.
// Content comes from ../../lib/site only; nothing here invents facts.
import { getNavigation, getAdvancedModules, link, type NavItem, type Training } from '../../lib/site';
import { localRoute } from '../../lib/routes.mjs';
import { meta } from './meta';

export const L = (route: string) => link(meta.id, route);

// ---------- dates ----------
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const parts = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m: m - 1, d };
};

/** "8–10 Dec", "30 Nov – 2 Dec", "8 Dec" (year left out: the finder groups by month). */
export function dayRange(start: string, end: string) {
  const a = parts(start);
  const b = parts(end || start);
  if (start === end || !end) return `${a.d} ${MONTH_SHORT[a.m]}`;
  if (a.m === b.m && a.y === b.y) return `${a.d}–${b.d} ${MONTH_SHORT[a.m]}`;
  return `${a.d} ${MONTH_SHORT[a.m]} – ${b.d} ${MONTH_SHORT[b.m]}`;
}
/** "8–10 December 2026", for running text and accessible names. */
export function longRange(start: string, end: string) {
  const a = parts(start);
  const b = parts(end || start);
  if (start === end || !end) return `${a.d} ${MONTH_LONG[a.m]} ${a.y}`;
  if (a.m === b.m && a.y === b.y) return `${a.d}–${b.d} ${MONTH_LONG[a.m]} ${a.y}`;
  if (a.y === b.y) return `${a.d} ${MONTH_LONG[a.m]} – ${b.d} ${MONTH_LONG[b.m]} ${a.y}`;
  return `${a.d} ${MONTH_LONG[a.m]} ${a.y} – ${b.d} ${MONTH_LONG[b.m]} ${b.y}`;
}
export const monthLabel = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTH_LONG[m - 1]} ${y}`;
};
/** Calendar days from start to end, both included. */
export function days(start: string, end: string) {
  if (!end) return 1;
  const ms = Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`);
  return Math.max(1, Math.round(ms / 86400000) + 1);
}

// ---------- labels ----------
const modules = getAdvancedModules();
export const moduleByCode = new Map(modules.map((m) => [m.code, m]));
export const MODULES = modules;
export const FOUNDATION_ROUTE = '/certifications/cpsa-certifications/cpsa-foundation-level/';
export const ADVANCED_ROUTE = '/certifications/cpsa-certifications/advanced-level/';
export const MODULES_ROUTE = '/certifications/cpsa-certifications/cpsa-advanced-level/';

export function courseOf(t: Training) {
  if (t.level === 'Foundation') return { code: 'CPSA-F', name: 'Foundation Level', route: FOUNDATION_ROUTE };
  const m = t.module ? moduleByCode.get(t.module) : undefined;
  return { code: t.module ?? 'CPSA-A', name: m?.name ?? 'Advanced Level', route: m?.route ?? MODULES_ROUTE };
}
export const formatLabel = (f: string) => (f === 'online' ? 'Online' : f === 'classroom' ? 'Classroom' : f === 'elearning' ? 'eLearning' : f);

/** "Foundation", "DDD" … → a readable label for an accreditation. */
export function accreditationLabel(code: string) {
  if (code === 'Foundation') return 'Foundation Level';
  return moduleByCode.get(code)?.name ?? code;
}

// ---------- navigation and breadcrumbs ----------
const nav = getNavigation(meta.id);
const labelByRoute = new Map<string, string>();
const walk = (items: NavItem[]) =>
  items.forEach((i) => {
    if (i.route && !labelByRoute.has(i.route)) labelByRoute.set(i.route, i.label.replace(/\s*®\s*/g, ' ').replace(/\s+/g, ' ').trim());
    if (i.children) walk(i.children);
  });
walk(nav.main);
labelByRoute.set('/', 'Home');

export interface Crumb { label: string; href?: string }

/** Breadcrumb trail for a route: every ancestor route the navigation names, then the page itself. */
export function crumbsFor(path: string, title: string, extra: { route: string; label?: string }[] = []): Crumb[] {
  const trail: Crumb[] = [{ label: 'Home', href: L('/') }];
  const segs = path.split('/').filter(Boolean);
  const known = new Map(labelByRoute);
  for (const e of extra) if (e.label) known.set(e.route, e.label);
  const ancestors = extra.length
    ? extra.map((e) => e.route)
    : segs.slice(0, -1).map((_, i) => `/${segs.slice(0, i + 1).join('/')}/`);
  for (const r of ancestors) {
    const label = known.get(r);
    if (label) trail.push({ label, href: L(r) });
  }
  trail.push({ label: title });
  return trail;
}

/** The top-level navigation entry a route belongs to (for the eyebrow and the section menu). */
export function sectionOf(path: string): NavItem | undefined {
  const contains = (i: NavItem): boolean =>
    (!!i.route && (i.route === path || (i.route !== '/' && path.startsWith(i.route)))) || !!i.children?.some(contains);
  return nav.main.find(contains);
}

// ---------- teasers from the home page Markdown ----------
export interface Teaser { title: string; href: string; external: boolean; text: string; lines: string[]; image?: string; alt?: string }

function hrefOf(url: string) {
  const r = localRoute(url);
  return r ? { href: L(r), external: false } : { href: url, external: true };
}

/** News, events and blog teasers as the live home page lists them (section → teasers). */
export function homeTeasers(markdown: string): Record<string, Teaser[]> {
  const out: Record<string, Teaser[]> = {};
  const sections = markdown.split(/^## /m).slice(1);
  for (const s of sections) {
    const [head, ...rest] = s.split('\n');
    const body = rest.join('\n');
    const items: Teaser[] = [];
    const blocks = body.split(/^#### /m).slice(1);
    // image of the n-th block sits just before it
    const images = [...body.matchAll(/\[!\[([^\]]*)\]\(([^)\s]+)[^)]*\)\]\(/g)].map((m) => ({ alt: m[1], src: m[2] }));
    blocks.forEach((b, i) => {
      const m = b.match(/^\[([^\]]+)\]\(([^)\s]+)/);
      if (!m) return;
      const after = b.split('\n').slice(1);
      const lines = after.map((l) => l.trim()).filter((l) => l && !l.startsWith('[') && !l.startsWith('!'));
      const text = lines.join(' ').replace(/\s+/g, ' ').trim();
      items.push({ title: m[1], ...hrefOf(m[2]), text, lines, image: images[i]?.src, alt: images[i]?.alt });
    });
    out[head.trim()] = items;
  }
  return out;
}

/** First real paragraphs of a Markdown text (skips headings, links-only lines and images). */
export function paragraphs(markdown: string | undefined, n = 2) {
  if (!markdown) return [];
  return markdown
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p && !/^[#!\[<|>-]/.test(p) && p.length > 60 && /[.:!?]$/.test(p))
    .slice(0, n)
    .map((p) => p.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' '));
}

export const NAV = nav;
