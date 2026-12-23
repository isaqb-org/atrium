// Shared data for every proposal. Proposals differ in layout and style, never in content.
import { getCollection, type CollectionEntry } from 'astro:content';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { CONTENT_DIR } from './content-dir.mjs';
import { DEDICATED, isRemoved, knownRoutes, localRoute, providerRoute, partnerRoute, certBodyRoute, faqRoute } from './routes.mjs';
import { FAQ_TOPICS } from './faq.mjs';

export { DEDICATED, providerRoute, partnerRoute, certBodyRoute, faqRoute };
export type Page = CollectionEntry<'pages'>;
export type Provider = CollectionEntry<'providers'>;
export type AcademicPartner = CollectionEntry<'academicPartners'>;
export type CertBody = CollectionEntry<'certBodies'>;
export type FaqEntry = CollectionEntry<'faq'>;

/** Prefix of a proposal, e.g. "/d-timetable". Every internal link goes through `link()`. */
export const baseOf = (variantId: string) => `/${variantId}`;
/** Link to a route (e.g. "/trainings/find-a-training/") inside proposal `variantId`. */
export const link = (variantId: string, route: string) => `${baseOf(variantId)}${route}`;

const readJson = (rel: string) => JSON.parse(readFileSync(path.join(CONTENT_DIR, rel), 'utf8'));

// ---------- navigation ----------
export interface NavItem {
  label: string;
  href: string;
  /** true if the link leaves the proposal (goes to the live site or elsewhere) */
  external: boolean;
  /** route inside the proposal, if internal */
  route?: string;
  children?: NavItem[];
}
export interface Navigation {
  main: NavItem[];
  footerColumns: { title: string; links: NavItem[] }[];
  legal: NavItem[];
  social: NavItem[];
  copyright: string;
}

function toItem(variantId: string, item: { label: string; url: string; children?: any[] }): NavItem {
  const route = localRoute(item.url);
  return {
    label: item.label.replace(/ /g, ' ').trim(),
    href: route ? link(variantId, route) : item.url,
    external: !route,
    route,
    children: item.children?.filter((c) => !isRemoved(c.url)).map((c) => toItem(variantId, c)),
  };
}

/** The live site's navbar, footer columns, legal and social links, with links mapped into the proposal. */
export function getNavigation(variantId: string): Navigation {
  const nav = readJson('data/navigation.json');
  const live = 'https://www.isaqb.org';
  const main = nav.main.map((i: any) => {
    // The path page is new: first entry of Certifications.
    if (i.label === 'Certifications') return { ...i, children: [{ label: 'Your Way to the Certificate', url: live + DEDICATED.way }, ...i.children] };
    // Two kinds of partner, built alike: the list, and below it how to become one. The live menu lacks the list of providers.
    if (i.label === 'Partners') return { ...i, children: [
      { label: 'Training Providers', url: live + DEDICATED.providers, children: [{ label: 'Become a Training Provider', url: `${live}/partners/become-a-training-provider/` }] },
      { label: 'Academic Partners', url: live + DEDICATED.partners, children: [{ label: 'Become an Academic Partner', url: `${live}/partners/become-an-academic-partner/` }] },
    ] };
    return i;
  });
  return {
    main: main.map((i: any) => toItem(variantId, i)),
    footerColumns: nav.footer_columns.map((c: any) => ({ title: c.title, links: c.links.filter((l: any) => !isRemoved(l.url)).map((l: any) => toItem(variantId, l)) })),
    legal: nav.legal.map((l: any) => toItem(variantId, l)),
    social: nav.social.map((l: any) => toItem(variantId, l)),
    copyright: nav.copyright ?? '',
  };
}

// ---------- trainings ----------
export interface Training {
  id: number;
  level: 'Foundation' | 'Advanced';
  /** Advanced module code (e.g. "DDD"); null for Foundation */
  module: string | null;
  dateText: string;
  start: string; // ISO date
  end: string;
  format: 'online' | 'classroom';
  location: string;
  language: string;
  provider: { name: string; slug: string; route?: string };
  trainer?: string;
  url: string;
}

/** Upcoming dated trainings, sorted by start date. The finder shows these. */
export function getTrainings(): Training[] {
  const today = new Date().toISOString().slice(0, 10);
  const data = readJson('data/trainings.json');
  return data.trainings
    .filter((t: any) => t.start && t.start >= today)
    .map((t: any) => ({
      id: t.id,
      level: t.level,
      module: t.module,
      dateText: t.date_text,
      start: t.start,
      end: t.end,
      format: t.format,
      location: t.location,
      language: t.language,
      provider: { ...t.provider, route: localRoute(`/isaqbproviders/${t.provider.slug}/`) },
      trainer: t.trainer || undefined,
      url: t.url,
    }))
    .sort((a: Training, b: Training) => a.start.localeCompare(b.start));
}

/**
 * A varied selection for teasers (home page): the next date of every Advanced module, plus Foundation
 * online and classroom dates and English-language dates, filled up with the next dates to at least `n`.
 * Usually about 30 entries, sorted by start date; slice it if you need fewer.
 */
export function getTrainingSample(n = 30): Training[] {
  const all = getTrainings();
  const pick = new Map<number, Training>();
  const firstOf = (pred: (t: Training) => boolean) => all.find((t) => pred(t) && !pick.has(t.id));
  for (const m of getAdvancedModules()) {
    const t = firstOf((t) => t.module === m.code);
    if (t) pick.set(t.id, t);
  }
  for (const pred of [
    (t: Training) => t.level === 'Foundation' && t.format === 'online',
    (t: Training) => t.level === 'Foundation' && t.format === 'classroom',
    (t: Training) => t.language === 'English',
  ])
    for (let i = 0; i < 4; i++) {
      const t = firstOf(pred);
      if (t) pick.set(t.id, t);
    }
  for (const t of all) {
    if (pick.size >= n) break;
    pick.set(t.id, t);
  }
  return [...pick.values()].sort((a, b) => a.start.localeCompare(b.start));
}

export interface Facets {
  levels: string[];
  modules: { code: string; name: string }[];
  formats: { value: string; label: string }[];
  languages: string[];
  months: { value: string; label: string }[];
}
export function getFacets(trainings = getTrainings()): Facets {
  const uniq = <T,>(xs: T[]) => [...new Set(xs)];
  const months = uniq(trainings.map((t) => t.start.slice(0, 7))).sort();
  return {
    levels: ['Foundation', 'Advanced'],
    modules: getAdvancedModules().filter((m) => trainings.some((t) => t.module === m.code)),
    formats: [
      { value: 'online', label: 'Online' },
      { value: 'classroom', label: 'Classroom' },
    ],
    languages: uniq(trainings.map((t) => t.language)).sort(),
    months: months.map((m) => ({
      value: m,
      label: new Date(`${m}-01T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
    })),
  };
}

// ---------- certification ----------
const MODULE_NAMES: Record<string, string> = {
  ADOC: 'Architecture Documentation',
  AGENTA: 'Architecture for Agentic Engineering Contexts',
  AGILA: 'Agile Software Architecture',
  API: 'API Design',
  ARCEVAL: 'Architecture Evaluation',
  CLOUDINFRA: 'Infrastructure, Container and Cloud Native',
  COSMO: 'Collaborative Software Modelling',
  DDD: 'Domain-Driven Design',
  DSL: 'Domain-Specific Languages',
  EAM: 'Enterprise Architecture Management',
  EMBEDDED: 'Embedded Systems',
  EMBEDDEDSEC: 'Embedded Security',
  FLEX: 'Flexible Architecture Models',
  FM: 'Formal Methods',
  FUNAR: 'Functional Software Architecture',
  GREEN: 'Sustainable Software Architecture',
  IMPROVE: 'Evolution and Improvement of Software Architectures',
  REQ4ARC: 'Requirements for Software Architects',
  SOFT: 'Social Skills',
  SWARC4AI: 'Software Architecture for AI Systems',
  WEB: 'Web Architecture',
  WEBSEC: 'Web Security',
};

/** The Advanced modules, with a link to their module page where the snapshot has one. */
export function getAdvancedModules(): { code: string; name: string; route?: string }[] {
  const prefix = '/certifications/cpsa-certifications/cpsa-advanced-level/';
  const routes = [...knownRoutes()].filter((r) => r.startsWith(prefix) && r !== prefix);
  return Object.entries(MODULE_NAMES).map(([code, name]) => {
    const c = code.toLowerCase();
    const route = routes.find((r) => r === `${prefix}${c}/` || r.startsWith(`${prefix}${c}-`));
    return { code, name, route };
  });
}

/**
 * Credit points of each Advanced Level module in the three areas of competence, read from the module
 * overview page of the snapshot ("tec 10 / method 20 / comm 0"). Modules the page does not list are left out.
 */
export function getModuleCredits(): { code: string; tech: number; method: number; comm: number }[] {
  const file = path.join(CONTENT_DIR, 'content/pages/certifications/cpsa-certifications/cpsa-advanced-level.md');
  let text = '';
  try { text = readFileSync(file, 'utf8'); } catch { return []; }
  const out: { code: string; tech: number; method: number; comm: number }[] = [];
  for (const m of text.matchAll(/Module (\S+)\s+####[^\n]*\n[\s\S]*?tec\s+(\d+)\s+method\s+(\d+)\s+comm\s+(\d+)/g))
    out.push({ code: m[1], tech: +m[2], method: +m[3], comm: +m[4] });
  return out;
}

// ---------- providers and partners ----------
/** Providers named in atrium#12; every proposal shows these prominently. */
export const FEATURED_PROVIDERS = [
  'socreatory-software-creators-academy',
  'arc42-dr-gernot-starke',
  'tecnovy-gmbh',
  'itech-progress-gmbh',
];
export const FEATURED_ACADEMIC_PARTNERS = [
  'fh-aachen-2',
  'furtwangen-university',
  'berliner-hochschule-fur-technik-2',
  'christian-albrechts-university-of-kiel-2',
];

const byTitle = (a: { data: { title: string } }, b: { data: { title: string } }) =>
  a.data.title.localeCompare(b.data.title, 'en', { sensitivity: 'base' });

export const getProviders = async () => (await getCollection('providers')).sort(byTitle);
export const getAcademicPartners = async () => (await getCollection('academicPartners')).sort(byTitle);
export const getCertBodies = async () => (await getCollection('certBodies')).sort(byTitle);

export async function getFeaturedProviders() {
  const all = await getProviders();
  return FEATURED_PROVIDERS.map((s) => all.find((p) => p.id === s)!).filter(Boolean);
}
export async function getFeaturedAcademicPartners() {
  const all = await getAcademicPartners();
  return FEATURED_ACADEMIC_PARTNERS.map((s) => all.find((p) => p.id === s)!).filter(Boolean);
}

/** Upcoming trainings of one provider. */
export const trainingsOf = (providerSlug: string) => getTrainings().filter((t) => t.provider.slug === providerSlug);

/** Logos for the partner logo marquee (training providers; atrium FR-010). */
export async function getMarqueeLogos() {
  return (await getProviders())
    .filter((p) => p.data.logo)
    .map((p) => ({ name: p.data.title, src: p.data.logo!, alt: p.data.logo_alt ?? `${p.data.title} logo`, route: providerRoute(p.id) }))
    .reduce(spreadApart, [] as { name: string; src: string; alt: string; route: string }[]);
}
/**
 * Two providers of one brand carry the same logo (Expleo Academy Germany, Expleo Technology Ireland).
 * In alphabetical order they stand side by side, and the marquee shows one logo twice in a row (Review F13).
 * A logo that would follow its twin goes to the first place where neither neighbour is its twin.
 * The client shuffle keeps them apart too (Layout.astro).
 */
function spreadApart<T extends { alt: string }>(out: T[], l: T): T[] {
  if (!out.length || out[out.length - 1].alt !== l.alt) return [...out, l];
  const j = out.findIndex((x, k) => x.alt !== l.alt && (k === 0 || out[k - 1].alt !== l.alt));
  return j < 0 ? [...out, l] : [...out.slice(0, j), l, ...out.slice(j)];
}

/** The Markdown page for a route, e.g. "/about/" → content/pages/about.md. */
export async function getPage(route: string) {
  const pages = await getCollection('pages');
  return pages.find((p) => (p.data.route ?? '/') === route);
}

/** Pages rendered by the generic Page component: all but the dedicated ones. */
export async function getGenericPages() {
  const dedicated = new Set(Object.values(DEDICATED));
  return (await getCollection('pages')).filter((p) => p.data.route && !dedicated.has(p.data.route) && !isRemoved(p.data.route));
}

// ---------- FAQ ----------
/** The FAQ topics with their entries, both in the fixed order of lib/faq.mjs (atrium FR-023). */
export async function getFaq() {
  const all = (await getCollection('faq')).sort((a, b) => a.data.order - b.data.order);
  return FAQ_TOPICS.map((t) => ({ ...t, entries: all.filter((e) => e.data.topic === t.id) }));
}
/** An answer as HTML for one proposal: its links carry the placeholder "route:" in place of the proposal's prefix. */
export const faqHtml = (e: FaqEntry, variantId: string) => (e.rendered?.html ?? '').replaceAll('href="route:', `href="${baseOf(variantId)}`);

/** The path of the iSAQB logo and the CPSA level marks, served from /brand/. */
export const BRAND = {
  logo: '/brand/isaqb-logo.png',
  cpsaFoundation: '/brand/cpsa-f.png',
  cpsaAdvanced: '/brand/cpsa-a.png',
};
