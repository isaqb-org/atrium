// Clause numbers: direction G addresses every page by a number, like the clauses of a standard.
// Main navigation entries are 1, 2, 3 …, their sub-pages 2.1, 2.2 …, the next level 2.1.1.
// Pages that are not in the navigation (module pages, providers, partners, certification bodies)
// get the next free sub-number below their nearest numbered ancestor, in alphabetical order.
// Legal pages are annexes (A, B, C). The numbers are derived from the navigation at build time,
// so they move when the navigation changes: who owns the scheme is an open question of the guide.
import { getCollection } from 'astro:content';
import { getNavigation, getProviders, getAcademicPartners, getCertBodies, providerRoute, partnerRoute, certBodyRoute, link, DEDICATED, type NavItem } from '../../lib/site';
import { meta } from './meta';

export interface Clause {
  num: string;
  label: string;
  /** route inside the proposal, if the clause is a page of it */
  route?: string;
  href: string;
  external: boolean;
  parent?: Clause;
  children: Clause[];
  /** true if the clause comes from the main navigation */
  inNav: boolean;
}

let cache: Promise<Map<string, Clause>> | undefined;
let roots: Clause[] = [];

const norm = (label: string) => label.replace(/\s*®\s*/g, ' ').replace(/\s+/g, ' ').trim();

async function build() {
  const nav = getNavigation(meta.id);
  const byRoute = new Map<string, Clause>();
  const add = (item: NavItem, num: string, parent?: Clause): Clause => {
    const c: Clause = { num, label: norm(item.label), route: item.route, href: item.href, external: item.external, parent, children: [], inNav: true };
    if (item.route && !byRoute.has(item.route)) byRoute.set(item.route, c);
    c.children = (item.children ?? []).map((ch, j) => add(ch, `${num}.${j + 1}`, c));
    return c;
  };
  roots = nav.main.map((item, i) => add(item, String(i + 1)));

  const derive = (parentRoute: string, route: string, label: string) => {
    const parent = byRoute.get(parentRoute);
    if (!parent || byRoute.has(route)) return;
    const c: Clause = { num: `${parent.num}.${parent.children.length + 1}`, label: norm(label), route, href: link(meta.id, route), external: false, parent, children: [], inNav: false };
    parent.children.push(c);
    byRoute.set(route, c);
  };
  for (const p of await getProviders()) derive(DEDICATED.providers, providerRoute(p.id), p.data.title);
  for (const p of await getAcademicPartners()) derive(DEDICATED.partners, partnerRoute(p.id), p.data.title);
  for (const p of await getCertBodies()) derive('/certifications/certification-bodies/', certBodyRoute(p.id), p.data.title);

  // other pages: below their nearest numbered ancestor, parents before children, alphabetical
  const pages = (await getCollection('pages'))
    .filter((p) => p.data.route && p.data.route !== '/')
    .sort((a, b) => {
      const da = a.data.route!.split('/').length, db = b.data.route!.split('/').length;
      return da - db || a.data.route!.localeCompare(b.data.route!);
    });
  for (const p of pages) {
    const route = p.data.route!;
    if (byRoute.has(route)) continue;
    let up = route.replace(/[^/]+\/$/, '');
    while (up.length > 1 && !byRoute.has(up)) up = up.replace(/[^/]+\/$/, '');
    if (byRoute.has(up)) derive(up, route, p.data.title);
  }
  // legal pages are annexes
  nav.legal.forEach((l, i) => {
    if (l.route && !byRoute.has(l.route))
      byRoute.set(l.route, { num: String.fromCharCode(65 + i), label: l.label, route: l.route, href: l.href, external: false, children: [], inNav: false });
  });
  return byRoute;
}

export async function clauseIndex() {
  cache ??= build();
  return cache;
}

/** The clause of a route, or undefined (home page, pages outside the scheme). */
export async function clauseOf(route: string) {
  return (await clauseIndex()).get(route);
}

/** Top-level clauses in navigation order. */
export async function topClauses() {
  await clauseIndex();
  return roots;
}

/** Next sibling of a clause. */
export function nextOf(c: Clause) {
  const sibs = c.parent ? c.parent.children : roots;
  const i = sibs.indexOf(c);
  return i >= 0 ? sibs[i + 1] : undefined;
}

/** Chain from the top-level clause down to (excluding) c. */
export function ancestorsOf(c: Clause) {
  const out: Clause[] = [];
  for (let p = c.parent; p; p = p.parent) out.unshift(p);
  return out;
}

/** The clause number of a route, for cross-references in text; '' if none. */
export async function numOf(route: string) {
  return (await clauseOf(route))?.num ?? '';
}
