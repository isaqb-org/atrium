// Helpers of proposal D (Timetable): date formatting for the board, breadcrumbs, the section
// navigation of the label column, and the news list. Read-only use of the shared data API.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import { CONTENT_DIR } from '../../lib/content-dir.mjs';
import { getAdvancedModules, getNavigation, type Training, type NavItem } from '../../lib/site';
import { meta } from './meta';

const utc = (iso: string) => new Date(`${iso}T00:00:00Z`);
const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => utc(iso).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });

/** "Wed", "9 Dec" */
export const weekday = (iso: string) => fmt(iso, { weekday: 'short' });
export const dayMonth = (iso: string) => fmt(iso, { day: 'numeric', month: 'short' });
export const longDate = (iso: string) => fmt(iso, { day: 'numeric', month: 'long', year: 'numeric' });
export const monthLabel = (ym: string) => fmt(`${ym}-01`, { month: 'long', year: 'numeric' });

/** Calendar days from start to end, inclusive. */
export const spanDays = (t: Training) => Math.round((utc(t.end || t.start).getTime() - utc(t.start).getTime()) / 864e5) + 1;

const MODULES = new Map(getAdvancedModules().map((m) => [m.code, m]));
export const moduleName = (code: string | null) => (code ? MODULES.get(code)?.name ?? code : '');
export const moduleRoute = (code: string | null) => (code ? MODULES.get(code)?.route : undefined);

/** "Stuttgart" and "Germany", or "Online" */
export function place(t: Training): { city: string; rest: string } {
  if (t.format === 'online') return { city: 'Online', rest: '' };
  const [city, ...rest] = (t.location || '').split(',').map((s) => s.trim());
  return { city: city || 'Classroom', rest: rest.join(', ') };
}

/** Trainings grouped by month ("2026-12"), in date order. */
export function byMonth(ts: Training[]) {
  const groups = new Map<string, Training[]>();
  for (const t of ts) {
    const k = t.start.slice(0, 7);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(t);
  }
  return [...groups.entries()].map(([month, items]) => ({ month, label: monthLabel(month), items }));
}

// ---------- navigation helpers ----------
const routeOf = (i: NavItem) => i.route?.split('#')[0];

/** The main navigation item whose subtree contains `route`. */
export function sectionOf(route: string): NavItem | undefined {
  const nav = getNavigation(meta.id);
  const contains = (i: NavItem): boolean =>
    (!!routeOf(i) && routeOf(i) !== '/' && route.startsWith(routeOf(i)!)) || !!i.children?.some(contains);
  // the deepest match wins, so /certifications/... does not land in "Trainings"
  let best: NavItem | undefined;
  let bestLen = -1;
  for (const top of nav.main) {
    const walk = (i: NavItem) => {
      const r = routeOf(i);
      if (r && r !== '/' && route.startsWith(r) && r.length > bestLen) {
        best = top;
        bestLen = r.length;
      }
      i.children?.forEach(walk);
    };
    walk(top);
  }
  return best ?? nav.main.find(contains);
}

let titles: Map<string, string> | undefined;
async function pageTitles() {
  if (titles) return titles;
  titles = new Map();
  for (const p of await getCollection('pages')) titles.set(p.data.route ?? '/', p.data.title);
  return titles;
}

/** Breadcrumb trail for a route: the ancestors that exist as pages. */
export async function crumbs(route: string) {
  const t = await pageTitles();
  const parts = route.split('/').filter(Boolean);
  const out: { label: string; route: string }[] = [];
  for (let i = 1; i < parts.length; i++) {
    const r = `/${parts.slice(0, i).join('/')}/`;
    if (t.has(r)) out.push({ label: t.get(r)!.replace(/\s*\|.*$/, ''), route: r });
  }
  return out;
}

// ---------- news and blog (read from the snapshot; the posts live on www.isaqb.org) ----------
export interface Notice { title: string; date: string; url: string; author?: string; topics: string[] }
export function latestPosts(folder: 'news' | 'blog', n = Infinity): Notice[] {
  const dir = path.join(CONTENT_DIR, 'content', folder);
  let files: string[] = [];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith('.md'));
  } catch {
    return [];
  }
  const unq = (v?: string) => v?.trim().replace(/^'(.*)'$/, (_m, x) => x.replace(/''/g, "'")).replace(/^"(.*)"$/, '$1');
  const field = (text: string, k: string) => unq(text.match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))?.[1]);
  return files
    .map((f) => {
      const text = readFileSync(path.join(dir, f), 'utf8');
      const fm = text.split(/^---$/m)[1] ?? '';
      const cats = fm.match(/^categories:\n((?:- .*\n?)+)/m)?.[1].split('\n').map((l) => unq(l.replace(/^- /, '')) ?? '').filter(Boolean) ?? [];
      return { title: field(fm, 'title') ?? '', date: (field(fm, 'date') ?? '').slice(0, 10), url: field(fm, 'source_url') ?? '', author: field(fm, 'posted_by'), topics: cats };
    })
    .filter((x) => x.title && x.date && x.url)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, n);
}
export const latestNews = (n = 4) => latestPosts('news', n);
