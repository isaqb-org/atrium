// Helpers of proposal C (Bridge). Read-only use of the shared data API; nothing here changes content.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import { CONTENT_DIR } from '../../lib/content-dir.mjs';
import { getAdvancedModules, getNavigation, DEDICATED, type NavItem, type Training } from '../../lib/site';
import { meta } from './meta';

// ---------- dates (guide ch. 11: the month as a word, 27 November 2026) ----------
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const parts = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m: m - 1, d, wd: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
};

/** "9–11 December", "30 November – 2 December" (year separately) */
export function dayRange(start: string, end?: string) {
  const a = parts(start);
  const b = parts(end || start);
  if (a.y === b.y && a.m === b.m) return a.d === b.d ? `${a.d} ${MONTHS[a.m]}` : `${a.d}–${b.d} ${MONTHS[a.m]}`;
  return `${a.d} ${MONTHS[a.m]} – ${b.d} ${MONTHS[b.m]}`;
}
/** "Wed – Fri, 2026" */
export function weekdayLine(start: string, end?: string) {
  const a = parts(start);
  const b = parts(end || start);
  const wd = a.d === b.d && a.m === b.m ? DAYS[a.wd] : `${DAYS[a.wd]} – ${DAYS[b.wd]}`;
  return `${wd} · ${b.y}`;
}
export const longDate = (iso: string) => {
  const p = parts(iso.slice(0, 10));
  return `${p.d} ${MONTHS[p.m]} ${p.y}`;
};
export const monthLabel = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};

// ---------- certification ----------
const MODULES = getAdvancedModules();
export const moduleName = (code: string | null) => MODULES.find((m) => m.code === code)?.name ?? code ?? '';
export const moduleRoute = (code: string | null) => MODULES.find((m) => m.code === code)?.route;
export const levelShort = (t: Pick<Training, 'level'>) => (t.level === 'Foundation' ? 'CPSA-F' : 'CPSA-A');
export const courseTitle = (t: Pick<Training, 'level' | 'module'>) =>
  t.level === 'Foundation' ? 'Foundation Level' : moduleName(t.module);

/** Number of thousands-formatted figure, English (30,000) */
export const fmt = (n: number) => n.toLocaleString('en-GB');

// ---------- people ----------
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .filter((c) => /\p{Lu}/u.test(c))
    .slice(0, 2)
    .join('');

// ---------- news and blog teasers (read from the snapshot; they link to the live site) ----------
export interface Post { title: string; date: string; description?: string; author?: string; url: string }
function field(text: string, name: string) {
  const m = text.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'));
  if (!m) return undefined;
  let v = m[1].trim();
  if (v.startsWith("'") && v.endsWith("'")) v = v.slice(1, -1).replace(/''/g, "'");
  else if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1).replace(/\\"/g, '"');
  return v;
}
export function latestPosts(kind: 'news' | 'blog', n = 3): Post[] {
  const dir = path.join(CONTENT_DIR, 'content', kind);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const text = readFileSync(path.join(dir, f), 'utf8').split(/^---$/m)[1] ?? '';
      return {
        title: field(text, 'title') ?? f,
        date: field(text, 'date') ?? '',
        description: field(text, 'description'),
        author: field(text, 'posted_by'),
        url: field(text, 'source_url') ?? `https://www.isaqb.org/${kind}/`,
      };
    })
    .filter((p) => p.date)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, n);
}
/** Shorten a teaser to whole words. */
export function excerpt(s = '', max = 170) {
  const clean = s.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, clean.lastIndexOf(' ', max)).replace(/[,;:–-]$/, '') + ' …';
}

// ---------- wayfinding: section, breadcrumb, hub children ----------
const nav = getNavigation(meta.id);
const SPECIAL: Record<string, string[]> = {
  '/isaqbproviders/': ['/trainings/', DEDICATED.providers],
  '/partner/': ['/certifications/', '/certifications/certification-bodies/'],
};

/** Top-level navigation entry a route belongs to (for the eyebrow and the current-page line). */
export function sectionOf(route: string): NavItem | undefined {
  for (const [prefix, chain] of Object.entries(SPECIAL)) if (route.startsWith(prefix)) route = chain[chain.length - 1];
  const all = (items: NavItem[], top?: NavItem): [NavItem, NavItem][] =>
    items.flatMap((i) => [[top ?? i, i] as [NavItem, NavItem], ...all(i.children ?? [], top ?? i)]);
  const hits = all(nav.main).filter(([, i]) => i.route && i.route !== '/' && route.startsWith(i.route.split('#')[0]));
  hits.sort((a, b) => b[1].route!.length - a[1].route!.length);
  return hits[0]?.[0];
}

let titles: Map<string, string> | undefined;
async function routeTitles() {
  if (titles) return titles;
  titles = new Map();
  for (const p of await getCollection('pages')) if (p.data.route) titles.set(p.data.route, p.data.title);
  // the navigation's labels are shorter and better known than some page titles
  const walk = (items: NavItem[]) => items.forEach((i) => { if (i.route) titles!.set(i.route, i.label); walk(i.children ?? []); });
  walk(nav.main);
  titles.set('/', 'Home');
  return titles;
}

/** Breadcrumb trail from Home to the parent of `route` (the current page is added by the caller). */
export async function crumbsFor(route: string): Promise<{ label: string; route: string }[]> {
  const t = await routeTitles();
  let chain: string[] = [];
  const special = Object.entries(SPECIAL).find(([p]) => route.startsWith(p));
  if (special) chain = special[1];
  else {
    const segs = route.split('/').filter(Boolean);
    for (let i = 1; i < segs.length; i++) chain.push(`/${segs.slice(0, i).join('/')}/`);
  }
  return [{ label: 'Home', route: '/' }, ...chain.filter((r) => t.has(r)).map((r) => ({ label: t.get(r)!, route: r }))];
}

/** Children of a navigation entry whose route is `route` (a hub page gets entry cards for them). */
export function hubChildren(route: string): NavItem[] {
  const find = (items: NavItem[]): NavItem | undefined => {
    for (const i of items) {
      if (i.route === route && i.children?.length) return i;
      const c = find(i.children ?? []);
      if (c) return c;
    }
  };
  return find(nav.main)?.children ?? [];
}

/** A plain description for a route (the page's own meta description), for entry cards. */
export async function descriptionOf(route?: string) {
  if (!route) return undefined;
  const p = (await getCollection('pages')).find((x) => x.data.route === route);
  const d = p?.data.description;
  if (!d) return undefined;
  // descriptions were written for search engines; keep the first sentence and drop the ® marks
  const first = d.replace(/®/g, '').split(/(?<=[.!?])\s/)[0];
  return excerpt(first, 140);
}

/** Line icon (guide ch. 06: 1.75px stroke, one colour) picked by the words of a label. */
export function iconFor(label: string): string {
  const l = label.toLowerCase();
  if (/exam|assessment/.test(l)) return 'exam';
  if (/bod(y|ies)|association|imprint/.test(l)) return 'body';
  if (/literature|glossary|curricul|download|blog|news/.test(l)) return 'book';
  if (/training|find/.test(l)) return 'find';
  if (/group|community|partner|provider|conduct|contact/.test(l)) return 'people';
  return 'cert';
}
export const ICONS: Record<string, string> = {
  cert: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M7 8h10M7 11h5"/><circle cx="16" cy="16" r="2.5"/><path d="M14.6 18.2 14 21l2-1 2 1-.6-2.8"/>',
  exam: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
  body: '<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6M3 20h18"/>',
  book: '<path d="M4 5c3-1 5-1 8 1 3-2 5-2 8-1v13c-3-1-5-1-8 1-3-2-5-2-8-1z"/><path d="M12 6v13"/>',
  find: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9" r="2.3"/><path d="M15.5 14.2c2.3-.3 4.4 1.2 5 4.3"/>',
  online: '<rect x="3" y="4.5" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16.5V20"/>',
  classroom: '<path d="M4 20V10l8-5 8 5v10"/><path d="M3 20h18M9 20v-5h6v5"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5S9.5 6.1 12 3.5z"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  phone: '<path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
};
