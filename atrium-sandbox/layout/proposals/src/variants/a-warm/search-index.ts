// What the site search finds (atrium FR-001 to FR-008): the titles of all pages of the snapshot.
// Built once per version as <version>/search.json. Routes carry no version prefix.
import { getArticles } from '../../lib/articles';
import { getAdvancedModules, getProviders, getAcademicPartners, getCertBodies, getGenericPages, getFaq, faqRoute, providerRoute, partnerRoute, certBodyRoute, DEDICATED } from '../../lib/site';

export interface Hit {
  /** title */
  t: string;
  /** route, without the version prefix */
  r: string;
  /** kind of page: the group it is listed in */
  k: string;
}

export async function searchIndex(): Promise<Hit[]> {
  const out: Hit[] = [];
  const seen = new Set<string>();
  const add = (t: string | undefined, r: string | undefined, k: string) => {
    if (!t || !r || seen.has(r)) return;
    seen.add(r);
    out.push({ t: t.replace(/­/g, '').replace(/\s+/g, ' ').trim(), r, k });
  };
  for (const m of getAdvancedModules()) add(`${m.code}: ${m.name}`, m.route, 'Advanced Level modules');
  add('Find a CPSA training', DEDICATED.finder, 'Pages');
  add('Accredited training providers', DEDICATED.providers, 'Pages');
  add('Academic partners', DEDICATED.partners, 'Pages');
  add('Partners', DEDICATED.partnersHub, 'Pages');
  add('Your way to the certificate', DEDICATED.way, 'Pages');
  add('FAQ: frequently asked questions', DEDICATED.faq, 'Pages');
  for (const t of await getFaq()) for (const e of t.entries) add(e.data.question, faqRoute(e.id), 'FAQ answers');
  for (const p of await getGenericPages()) if (p.data.route !== '/') add(p.data.title, p.data.route, 'Pages');
  for (const p of await getProviders()) add(p.data.title, providerRoute(p.id), 'Training providers');
  for (const p of await getAcademicPartners()) add(p.data.title, partnerRoute(p.id), 'Academic partners');
  for (const p of await getCertBodies()) add(p.data.title, certBodyRoute(p.id), 'Certification bodies');
  add('Blog', DEDICATED.blog, 'Pages');
  add('News', DEDICATED.news, 'Pages');
  for (const a of await getArticles()) add(a.data.title, a.data.route, 'News and articles');
  return out;
}
