// Helpers of proposal A (Warm): date formatting, breadcrumbs, sections, news and blog teasers.
// Everything here reads shared data; nothing is invented.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import { CONTENT_DIR } from '../../lib/content-dir.mjs';
import { getAdvancedModules, getNavigation, link, type NavItem, type Training } from '../../lib/site';
import { meta } from './meta';

export const L = (route: string) => link(meta.id, route);

// ---------- dates ----------
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MON = MONTH.map((m) => m.slice(0, 3));
const parts = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m: m - 1, d };
};

/** "9–11", "December 2026", and a full spoken form, for a training's date block. */
export function dateBlock(start: string, end: string) {
  const a = parts(start);
  const b = parts(end || start);
  const sameDay = start === end || !end;
  const sameMonth = a.y === b.y && a.m === b.m;
  if (sameDay) return { days: String(a.d), sub: `${MONTH[a.m]} ${a.y}`, wide: false, full: `${a.d} ${MONTH[a.m]} ${a.y}` };
  if (sameMonth)
    return { days: `${a.d}–${b.d}`, sub: `${MONTH[a.m]} ${a.y}`, wide: false, full: `${a.d} to ${b.d} ${MONTH[a.m]} ${a.y}` };
  return {
    days: `${a.d} ${MON[a.m]} – ${b.d} ${MON[b.m]}`,
    sub: String(b.y),
    wide: true,
    full: `${a.d} ${MONTH[a.m]}${a.y !== b.y ? ` ${a.y}` : ''} to ${b.d} ${MONTH[b.m]} ${b.y}`,
  };
}

/** "27 November 2026" */
export function longDate(iso: string) {
  const p = parts(iso.slice(0, 10));
  return `${p.d} ${MONTH[p.m]} ${p.y}`;
}

export const monthLabel = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTH[m - 1]} ${y}`;
};

// ---------- modules ----------
const MODULES = getAdvancedModules();
export const moduleInfo = (code?: string | null) => MODULES.find((m) => m.code === code);

/** Title and level label of a training. */
export function courseOf(t: Training) {
  if (t.level === 'Foundation') return { title: 'Foundation Level', tag: 'CPSA-F', route: '/certifications/cpsa-certifications/cpsa-foundation-level/' };
  const m = moduleInfo(t.module);
  return { title: m?.name ?? t.module ?? 'Advanced Level', tag: `CPSA-A · ${t.module}`, route: m?.route };
}

// ---------- navigation helpers ----------
const flat = (items: NavItem[]): NavItem[] => items.flatMap((i) => [i, ...flat(i.children ?? [])]);

/** The main navigation entry a route belongs to (for the current-section ring and the eyebrow). */
export function sectionOf(route: string) {
  const nav = getNavigation(meta.id);
  let r = route;
  if (r.startsWith('/isaqbproviders/')) r = '/trainings/accredited-training-providers/';
  if (r.startsWith('/partner/')) r = '/certifications/certification-bodies/';
  if (r.startsWith('/news/')) r = '/service/';
  return nav.main.find((item) => flat([item]).some((i) => i.route && i.route !== '/' && (r === i.route || r.startsWith(i.route.split('#')[0]))));
}

let pageTitles: Map<string, string> | undefined;
async function titles() {
  if (pageTitles) return pageTitles;
  pageTitles = new Map();
  for (const p of await getCollection('pages')) if (p.data.route) pageTitles.set(p.data.route, p.data.title);
  // the menu's labels read better than some page titles
  for (const i of flat(getNavigation(meta.id).main)) if (i.route) pageTitles.set(i.route, i.label);
  return pageTitles;
}

/** Breadcrumb trail for a route: every ancestor that is a page of its own. */
export async function crumbs(route: string, current: string) {
  const t = await titles();
  let r = route;
  const trail: { label: string; href?: string }[] = [{ label: 'Home', href: L('/') }];
  let ancestors: string[] = [];
  if (r.startsWith('/isaqbproviders/')) ancestors = ['/trainings/', '/trainings/accredited-training-providers/'];
  else if (r.startsWith('/partner/')) ancestors = ['/certifications/', '/certifications/certification-bodies/'];
  else {
    const segs = r.split('/').filter(Boolean);
    for (let i = 1; i < segs.length; i++) ancestors.push(`/${segs.slice(0, i).join('/')}/`);
  }
  for (const a of ancestors) if (t.has(a)) trail.push({ label: t.get(a)!, href: L(a) });
  trail.push({ label: current });
  return trail;
}

/** Short description: the first sentence of a text, for cards. */
export function firstSentence(s?: string, max = 150) {
  if (!s) return '';
  const clean = s.replace(/\s+/g, ' ').replace(/®/g, '').trim();
  const m = clean.match(/^.+?[.!?](\s|$)/);
  let out = (m ? m[0] : clean).trim();
  if (out.length > max) out = out.slice(0, out.lastIndexOf(' ', max)) + ' …';
  return out;
}

// ---------- news and blog teasers (read from the snapshot; not a content collection) ----------
export interface Post {
  title: string;
  date: string;
  description?: string;
  url: string;
  category?: string;
}
function field(text: string, name: string) {
  const m = text.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'));
  if (!m) return undefined;
  let v = m[1].trim();
  if (v.startsWith("'") && v.endsWith("'")) v = v.slice(1, -1).replace(/''/g, "'");
  else if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
  return v.replace(/\u00ad/g, '');
}
/** Latest posts of the live site's news or blog, newest first. They link to the live site. */
export function latestPosts(kind: 'news' | 'blog', n = 3): Post[] {
  const dir = path.join(CONTENT_DIR, 'content', kind);
  let files: string[] = [];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith('.md'));
  } catch {
    return [];
  }
  return files
    .map((f) => {
      const text = readFileSync(path.join(dir, f), 'utf8').split(/^---$/m)[1] ?? '';
      const route = field(text, 'route') ?? `/${kind}/${f.replace(/\.md$/, '')}/`;
      const cat = text.match(/^categories:\s*\n-\s*(.+)$/m)?.[1]?.trim();
      return {
        title: field(text, 'title') ?? f,
        date: field(text, 'date') ?? '',
        description: field(text, 'description'),
        url: `https://www.isaqb.org${route}`,
        category: cat && cat !== 'Uncategorized' ? cat : undefined,
      };
    })
    .filter((p) => p.date)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, n);
}

/** Short label of a social link: "Follow us on LinkedIn" → "LinkedIn". */
export const socialLabel = (s: string) => s.replace(/^(follow|watch) us on\s+/i, '').trim();
