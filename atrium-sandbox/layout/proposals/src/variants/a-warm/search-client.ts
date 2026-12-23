// Search in the browser, for the field in the header and for the results page.
// It matches every word of the query against the page titles of <version>/search.json.
export interface Hit { t: string; r: string; k: string }

const cache = new Map<string, Promise<Hit[]>>();
/** The index of one version. A load that fails gives no hits and is tried again with the next query. */
export function loadIndex(url: string): Promise<Hit[]> {
  let load = cache.get(url);
  if (!load) {
    load = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`search index: ${r.status}`);
      return r.json() as Promise<Hit[]>;
    });
    cache.set(url, load);
    load.catch(() => cache.delete(url));
  }
  return load.catch(() => []);
}

/** The kind of one hit, from the name of its group: "Certification bodies" → "Certification body". */
export const kindOf = (group: string) => group === 'News and articles' ? 'News or article' : group.replace(/ies$/, 'y').replace(/s$/, '');

const wordsOf = (q: string) => q.toLowerCase().split(/\s+/).filter(Boolean);

/** Hits for a query, best first: a title that starts with a word ranks above one that only contains it. */
export function find(all: Hit[], q: string): Hit[] {
  const words = wordsOf(q);
  if (!words.length) return [];
  const score = (h: Hit) => {
    const t = h.t.toLowerCase();
    let s = 0;
    for (const w of words) {
      const i = t.indexOf(w);
      if (i < 0) return 0;
      s += i === 0 ? 3 : /[\s:(\-/]/.test(t[i - 1]) ? 2 : 1;
    }
    return s;
  };
  return all
    .map((h) => [score(h), h] as const)
    .filter(([s]) => s > 0)
    .sort((a, b) => b[0] - a[0] || a[1].t.localeCompare(b[1].t))
    .map(([, h]) => h);
}

/** Hits by kind of page, in the order of their best hit. */
export function groups(hits: Hit[]): [string, Hit[]][] {
  const m = new Map<string, Hit[]>();
  for (const h of hits) m.set(h.k, [...(m.get(h.k) ?? []), h]);
  return [...m];
}

/** The title as nodes, with the words that match in bold. */
export function marked(title: string, q: string): Node[] {
  const words = wordsOf(q).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!words.length) return [document.createTextNode(title)];
  // split() with a group returns text and match in turn, so every second part is a match
  return title.split(new RegExp(`(${words.join('|')})`, 'gi')).flatMap((part, i) => {
    if (!part) return [];
    if (i % 2 === 0) return [document.createTextNode(part)];
    const b = document.createElement('b');
    b.textContent = part;
    return [b];
  });
}
