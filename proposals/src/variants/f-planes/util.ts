// Helpers of proposal F (Planes): date formatting, breadcrumbs, section navigation, news teasers.
// Everything reads the shared data; nothing here invents content.
import { getCollection } from 'astro:content';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { CONTENT_DIR } from '../../lib/content-dir.mjs';
import { getAdvancedModules, getNavigation, type Training, type NavItem } from '../../lib/site';
import { meta } from './meta';

export const MODULES = getAdvancedModules();
export const moduleName = (code: string | null) => (code ? MODULES.find((m) => m.code === code)?.name ?? code : '');
export const moduleRoute = (code: string) => MODULES.find((m) => m.code === code)?.route;

export const FOUNDATION_ROUTE = '/certifications/cpsa-certifications/cpsa-foundation-level/';
export const ADVANCED_ROUTE = '/certifications/cpsa-certifications/advanced-level/';
export const MODULES_ROUTE = '/certifications/cpsa-certifications/cpsa-advanced-level/';
export const CERT_BODIES_ROUTE = '/certifications/certification-bodies/';

// ---------- dates: the month is always a word (guide chapter 11) ----------
const day = (iso: string) => new Date(`${iso}T00:00:00Z`);
const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => day(iso).toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
/** "9 Dec" */
export const dayMonth = (iso: string) => fmt(iso, { day: 'numeric', month: 'short' });
/** "9 December 2026" */
export const longDate = (iso: string) => fmt(iso, { day: 'numeric', month: 'long', year: 'numeric' });
/** "9–11 Dec 2026", "30 Dec 2026 – 2 Jan 2027" */
export function dateRange(start: string, end: string) {
  if (!end || end === start) return fmt(start, { day: 'numeric', month: 'short', year: 'numeric' });
  const [s, e] = [day(start), day(end)];
  if (s.getUTCFullYear() !== e.getUTCFullYear())
    return `${fmt(start, { day: 'numeric', month: 'short', year: 'numeric' })} – ${fmt(end, { day: 'numeric', month: 'short', year: 'numeric' })}`;
  if (s.getUTCMonth() !== e.getUTCMonth())
    return `${fmt(start, { day: 'numeric', month: 'short' })} – ${fmt(end, { day: 'numeric', month: 'short', year: 'numeric' })}`;
  return `${s.getUTCDate()}–${fmt(end, { day: 'numeric', month: 'short', year: 'numeric' })}`;
}

/** Short name of a training: "Foundation Level" or the module code. */
export const trainingTitle = (t: Training) => (t.level === 'Foundation' ? 'Foundation Level' : t.module ?? 'Advanced Level');
/** Second line: "CPSA-F" or the module's full name. */
export const trainingSub = (t: Training) => (t.level === 'Foundation' ? 'CPSA-F' : moduleName(t.module));
export const trainingPlace = (t: Training) => (t.format === 'online' ? 'Online' : t.location);

// ---------- text ----------
/** The first sentence(s) of a text, cut at a sentence end, at most `max` characters. */
export function firstSentences(text: string | undefined, max = 180) {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (end > 40) return cut.slice(0, end + 1);
  return `${cut.replace(/\s+\S*$/, '')} …`;
}
/** Drops the ® signs of the WordPress titles for headings set large. */
export const plain = (s: string) => s.replace(/\s*®/g, '').replace(/ /g, ' ').trim();

// ---------- breadcrumbs and section navigation ----------
export interface Crumb { label: string; route: string }
let titles: Map<string, string> | undefined;
async function routeTitles() {
  if (titles) return titles;
  titles = new Map();
  for (const p of await getCollection('pages')) titles.set(p.data.route ?? '/', plain(p.data.title));
  titles.set('/', 'Home');
  return titles;
}
/** Breadcrumb trail for a route, from Home to the parent of the page (the page itself is the heading). */
export async function crumbsFor(route: string): Promise<Crumb[]> {
  const t = await routeTitles();
  const out: Crumb[] = [{ label: 'Home', route: '/' }];
  const parts = route.split('/').filter(Boolean);
  for (let i = 1; i < parts.length; i++) {
    const r = `/${parts.slice(0, i).join('/')}/`;
    if (t.has(r)) out.push({ label: t.get(r)!, route: r });
  }
  return out;
}

/** The main-menu section a route belongs to: the top item whose subtree links to it, or whose route is its prefix. */
export function sectionOf(route: string): NavItem | undefined {
  const main = getNavigation(meta.id).main;
  const has = (i: NavItem): boolean => i.route === route || !!i.children?.some(has);
  return main.find(has) ?? main.find((i) => i.route && i.route !== '/' && route.startsWith(i.route));
}

// ---------- news (read from the snapshot; links go to the live site) ----------
export interface News { title: string; date: string; description: string; url: string }
const field = (text: string, name: string) => {
  const m = text.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'));
  if (!m) return '';
  let v = m[1].trim();
  if (v.startsWith("'") && v.endsWith("'")) v = v.slice(1, -1).replace(/''/g, "'");
  else if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
  return v;
};
export function getNews(n = 3): News[] {
  const dir = path.join(CONTENT_DIR, 'content', 'news');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const text = readFileSync(path.join(dir, f), 'utf8').split(/^---$/m)[1] ?? '';
      return { title: field(text, 'title'), date: field(text, 'date').slice(0, 10), description: field(text, 'description'), url: field(text, 'source_url') };
    })
    .filter((x) => x.title && x.date && x.url)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, n);
}

/** Display name of a social link: "Follow us on LinkedIn" → "LinkedIn". */
export const socialName = (label: string) => label.replace(/^(Follow|Watch) us on\s+/i, '').replace(/^Youtube$/i, 'YouTube');
