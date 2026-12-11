// Helpers of proposal E "Layers": dates, breadcrumbs, and a clean-up of the converted WordPress HTML.
import { getCollection } from 'astro:content';
import path from 'node:path';
import { getAdvancedModules, getTrainings, link, DEDICATED, type Training } from '../../lib/site';
import { meta } from './meta';

export const L = (route: string) => link(meta.id, route);

// ---------- dates ----------
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const parts = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return { d: d.getUTCDate(), m: d.getUTCMonth(), y: d.getUTCFullYear(), wd: d.getUTCDay() };
};
/** "9–11 Dec", "30 Nov – 2 Dec", "9 Dec" */
export function dateRange(t: Pick<Training, 'start' | 'end'>) {
  const a = parts(t.start);
  const b = parts(t.end || t.start);
  if (t.end === t.start || !t.end) return `${a.d} ${MON[a.m]}`;
  if (a.m === b.m && a.y === b.y) return `${a.d}–${b.d} ${MON[a.m]}`;
  return `${a.d} ${MON[a.m]} – ${b.d} ${MON[b.m]}`;
}
/** "Wed–Fri, 2026" */
export function dayRange(t: Pick<Training, 'start' | 'end'>) {
  const a = parts(t.start);
  const b = parts(t.end || t.start);
  const days = t.end && t.end !== t.start ? `${DAY[a.wd]}–${DAY[b.wd]}` : DAY[a.wd];
  return `${days} · ${b.y}`;
}
export const shortDate = (iso: string) => {
  const a = parts(iso);
  return `${a.d} ${MON[a.m]}`;
};
export const monthLabel = (ym: string) =>
  new Date(`${ym}-01T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

// ---------- trainings ----------
const MODULES = getAdvancedModules();
export const moduleName = (code: string | null) => MODULES.find((m) => m.code === code)?.name ?? code ?? '';
export const trainingTitle = (t: Training) => (t.level === 'Foundation' ? 'Foundation Level' : `${t.module} · ${moduleName(t.module)}`);
export const where = (t: Training) => (t.format === 'online' ? 'Online' : t.location.replace(/^Online \/ Remote Training$/, 'Online'));

/** Link into the training finder with filters set (the finder mirrors them from the URL). */
export const finderLink = (q: Record<string, string> = {}) => {
  const s = new URLSearchParams(Object.entries(q).filter(([, v]) => v)).toString();
  return L(DEDICATED.finder) + (s ? `?${s}` : '');
};

/** Upcoming dates per module code, and for Foundation. */
export function countsByModule() {
  const all = getTrainings();
  const by: Record<string, number> = { Foundation: 0 };
  for (const t of all) {
    const k = t.level === 'Foundation' ? 'Foundation' : t.module ?? '';
    by[k] = (by[k] ?? 0) + 1;
  }
  return by;
}

// ---------- pages, breadcrumbs ----------
let titles: Map<string, { title: string; description?: string }> | undefined;
export async function pageIndex() {
  if (titles) return titles;
  const pages = await getCollection('pages');
  titles = new Map(pages.map((p) => [p.data.route ?? '/', { title: p.data.title, description: p.data.description }]));
  return titles;
}

export interface Crumb { label: string; href: string }
/** Home › ancestors of `route` that exist as pages. The current page is not included. */
export async function breadcrumbs(route: string, extra: Crumb[] = []): Promise<Crumb[]> {
  const idx = await pageIndex();
  const out: Crumb[] = [{ label: 'Home', href: L('/') }];
  const segs = route.split('/').filter(Boolean);
  for (let i = 1; i < segs.length; i++) {
    const r = `/${segs.slice(0, i).join('/')}/`;
    const p = idx.get(r);
    if (p) out.push({ label: p.title.replace(/®/g, ''), href: L(r) });
  }
  return [...out, ...extra];
}

// ---------- converted WordPress HTML ----------
// The imagery chapter of the guide: no stock photos. These file names are the stock and mood pictures of the old site.
const STOCK = /(istock|istockphoto|unsplash|box_thumb|pages-bg|library-high-angle|news-hero|spinner\.gif|shutterstock|pexels)/i;
const MORE = /^(read more|learn more|more|mehr erfahren|weiterlesen)$/i;
const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/**
 * Cleans the HTML of a converted WordPress page for the reading column:
 * drops stock photos and WordPress widget leftovers, demotes in-content h1, and turns
 * "image card + title + Read more" patterns into one stack of link layers (guide: hub entries as layers).
 */
export async function cleanHtml(html: string, route: string): Promise<string> {
  const idx = await pageIndex();
  let h = html;
  // stock photos, with the link or paragraph around them
  h = h.replace(/<img\b[^>]*>/g, (img) => {
    const src = img.match(/src="([^"]*)"/)?.[1] ?? '';
    return STOCK.test(src) ? '' : img;
  });
  h = h.replace(/<a\b[^>]*>\s*<\/a>/g, '');
  // WordPress filter widgets that did not survive the conversion
  h = h.replace(/<p>\s*(Loading…|Loading\.\.\.|Load more|Reset filter)\s*<\/p>/g, '');
  h = h.replace(/<p>\s*<\/p>/g, '');
  // h1 inside the content: the title band holds the page's h1
  h = h.replace(/<h1(\s|>)/g, '<h2 class="was-h1"$1').replace(/<\/h1>/g, '</h2>');
  // "Title" + "Read more" link → one entry
  h = h.replace(/<p>([^<]{2,90})<\/p>\s*<p>\s*<a\b([^>]*)>([^<]*)<\/a>\s*<\/p>/g, (m, title, attrs, label) => {
    if (!MORE.test(label.trim())) return m;
    const href = attrs.match(/href="([^"]*)"/)?.[1] ?? '#';
    let desc = '';
    if (!/^[a-z]+:/i.test(href)) {
      const target = path.posix.resolve(route, href.split('#')[0]).replace(/\/?$/, '/');
      desc = idx.get(target)?.description ?? '';
    }
    const ext = /^https?:/.test(href) ? ' rel="noopener"' : '';
    return `<li class="entry"><a href="${href}"${ext}><b>${title.trim()}</b>${desc ? `<span>${desc}</span>` : ''}<i>Open page</i></a></li>`;
  });
  h = h.replace(/(?:<li class="entry">[\s\S]*?<\/li>\s*)+/g, (m) => `<ul class="entries">${m}</ul>`);
  // a paragraph that is one link only reads as an action
  h = h.replace(/<p>\s*(<a\b[^>]*>[^<]{2,80}<\/a>)\s*<\/p>/g, '<p class="act">$1</p>');
  return h;
}
export { strip as textOf };
