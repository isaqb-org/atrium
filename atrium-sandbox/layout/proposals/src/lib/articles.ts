// Blog posts and news items: one content type ("Article") in two streams, for the templates Article and ArticleList.
import { getCollection, type CollectionEntry } from 'astro:content';
import { getAdvancedModules } from './site';
import { isStockPhoto } from './stock-photos.mjs';

export type Article = CollectionEntry<'articles'>;
export type Kind = 'blog' | 'news';
export const KINDS: Record<Kind, { title: string; one: string; back: string }> = {
  blog: { title: 'Blog', one: 'Blog article', back: 'All blog articles' },
  news: { title: 'News', one: 'News item', back: 'All news' },
};
export const PER_PAGE = 12;

export const kindOfArticle = (a: Article) => a.id.split('/')[0] as Kind;

/** Newest first. */
export const getArticles = async (kind?: Kind) =>
  (await getCollection('articles')).filter((a) => !kind || kindOfArticle(a) === kind).sort((a, b) => b.data.date.localeCompare(a.data.date));

// ---------- topics ----------
export const TOPICS = [
  { id: 'foundation-level', label: 'Foundation Level' },
  { id: 'advanced-level', label: 'Advanced Level' },
  { id: 'more', label: 'More topics' },
] as const;
export type TopicId = (typeof TOPICS)[number]['id'];

const MODULES = getAdvancedModules();
/** The Advanced Level modules an article is filed under. */
export const modulesOf = (a: Article) => MODULES.filter((m) => a.data.categories.includes(m.code));
export function topicsOf(a: Article): TopicId[] {
  const c = a.data.categories.map((x) => x.toUpperCase());
  const out: TopicId[] = [];
  if (c.includes('FOUNDATION LEVEL')) out.push('foundation-level');
  if (c.includes('ADVANCED LEVEL') || modulesOf(a).length) out.push('advanced-level');
  return out.length ? out : ['more'];
}
/** "Advanced Level · DDD", or the name of the stream for an article without a level. */
export function topicLabel(a: Article) {
  const levels = TOPICS.filter((t) => t.id !== 'more' && topicsOf(a).includes(t.id)).map((t) => t.label);
  return [...levels, ...modulesOf(a).map((m) => m.code)].join(' · ') || KINDS[kindOfArticle(a)].title;
}

// ---------- fields derived from the text ----------
/** Minutes at 200 words a minute, at least 1. */
export const readingTime = (a: Article) => Math.max(1, Math.round((a.body ?? '').replace(/\]\([^)]*\)/g, ']').split(/\s+/).length / 200));
/** The people an article names as its authors, else who posted it. */
export const bylineOf = (a: Article) => (a.data.authors.length ? a.data.authors.map((x) => x.name) : [a.data.posted_by]).filter((x): x is string => !!x);
/** The picture above the text: no stock photo, and none that the text itself shows. */
export const pictureOf = (a: Article) =>
  a.data.image && !isStockPhoto(a.data.image) && !(a.body ?? '').includes(a.data.image) ? { src: a.data.image, alt: a.data.image_alt ?? '' } : undefined;

/** Up to `n` articles of both streams that share modules, tags or a level; the newest first among equals. */
export async function relatedTo(a: Article, n = 3) {
  const mods = new Set(modulesOf(a).map((m) => m.code));
  const tags = new Set(a.data.tags);
  const levels = topicsOf(a).filter((t) => t !== 'more');
  const score = (b: Article) =>
    modulesOf(b).filter((m) => mods.has(m.code)).length * 4 + b.data.tags.filter((t) => tags.has(t)).length + (topicsOf(b).some((t) => levels.includes(t as any)) ? 1 : 0);
  return (await getArticles())
    .filter((b) => b.id !== a.id)
    .map((b) => ({ b, s: score(b) }))
    .sort((x, y) => y.s - x.s) // stable: equal scores stay newest first
    .slice(0, n)
    .map((x) => x.b);
}

// ---------- pages ----------
export interface ListProps { type: 'list'; kind: Kind; topic?: TopicId; page: number; pages: number; total: number; items: Article[] }
export interface ArticleProps { type: 'article'; entry: Article }

export const listPath = (kind: Kind, topic?: TopicId, page = 1) => `/${kind}/${topic ? `topic/${topic}/` : ''}${page > 1 ? `page/${page}/` : ''}`;

/** Every page of a stream: the list, its topics, the further pages of both, and the articles. All static, so all work without JavaScript. */
export async function articlePaths(kind: Kind) {
  const all = await getArticles(kind);
  const param = (route: string) => route.replace(`/${kind}/`, '').replace(/\/$/, '') || undefined;
  // news items carry hardly any category in the snapshot: a topic filter would find next to nothing
  const topics: (TopicId | undefined)[] = kind === 'blog' ? [undefined, ...TOPICS.map((t) => t.id)] : [undefined];
  const lists = topics.flatMap((topic) => {
    const found = topic ? all.filter((a) => topicsOf(a).includes(topic)) : all;
    const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
    return Array.from({ length: pages }, (_, i) => ({
      params: { path: param(listPath(kind, topic, i + 1)) },
      props: { type: 'list', kind, topic, page: i + 1, pages, total: found.length, items: found.slice(i * PER_PAGE, (i + 1) * PER_PAGE) } as ListProps | ArticleProps,
    }));
  });
  return [...lists, ...all.map((entry) => ({ params: { path: param(entry.data.route) }, props: { type: 'article', entry } as ListProps | ArticleProps }))];
}
