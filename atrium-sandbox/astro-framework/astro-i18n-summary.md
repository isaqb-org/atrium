# i18n and language URLs for www.isaqb.org: overall recommendation

Status: proposal by Claude, 2026-12-16, not yet decided. It combines four
research answers ([Claude](https://github.com/isaqb-org/atrium/blob/9bec4490af/atrium-sandbox/astro-framework/astro-18n-claude-fable.md),
[Codex](https://github.com/isaqb-org/atrium/blob/9bec4490af/atrium-sandbox/astro-framework/astro-18n-codex-astra.md), [agy](https://github.com/isaqb-org/atrium/blob/9bec4490af/atrium-sandbox/astro-framework/astro-i18n-agy-neon.md),
[Perplexity](https://github.com/isaqb-org/atrium/blob/9bec4490af/atrium-sandbox/astro-framework/astro-18n-perplexity.md)) with a check of the live site.
Guiding priority, set by the human: low maintenance later counts more than an
easy migration now.

**Every language uses the same English path, and every language except English
has a prefix:** `/de/about/`, `/es/about/`, `/zh-hans/about/`. **Open:**
whether English stays at `/about/` (recommended) or moves to `/en/about/`
([[ISS-015-does-english-get-the-address-prefix-en]]).

## Recommendations

### Addresses

1. **English has no prefix** (`prefixDefaultLocale: false`). Recommended, but
   open: the product owners and the infrastructure stakeholders decide
   ([[ISS-015-does-english-get-the-address-prefix-en]]). `/en/` would be more
   consistent, but the gain in maintenance is small. No prefix is one special
   case, and Astro's URL helper covers it. `/en/` needs about 19 permanent
   redirect rules for the 425 English addresses, and `/` becomes a redirect or
   a language picker. The address `/en/…` in [[no-consent-banner]] is only an
   example (confirmed by the human, 2026-12-16).
2. **Slugs are English in every language.** The file name is the address and
   also links the language versions. Translated slugs would need a decision,
   a mapping and possibly a redirect for every page in every language.
3. **No top-level English slug equals a language prefix.** The build checks
   this. Needed only if English has no prefix.

### Content

4. **Pages:** one folder per language with the same file name, for example
   `pages/en/about.md` and `pages/de/about.md`.
5. **Data records** such as provider profiles: one file per record, with
   language fields only for translated text (`description.en`,
   `description.de`). Names and addresses exist once.
6. **Required languages:** the schema requires English everywhere, and German
   where a requirement demands it, as
   [[FR-012-edit-the-own-provider-profile]] does for the description.

### Fallback and code

7. **Our own fallback code**, for whole pages and single fields. Astro's
   `i18n.fallback` stays unset, because it handles whole pages only and shows
   no note.
8. **Fallback text** gets a visible note and `lang="en"`. `<html lang>` stays
   the page language.
9. **One language list** drives routes, switcher, search and metadata. Each
   entry has code, path, label, text direction and an optional font stack.
10. **No i18n library at the start.** Interface texts live in one dictionary
    per language. `Intl.PluralRules` covers plurals.

### Visitors, search and search engines

11. **Language switcher:** plain links to the same page in the other language,
    without JavaScript.
12. **First visit:** English, no redirect by browser language, no remembered
    choice. The public site writes nothing to browser storage
    ([[no-consent-banner]]).
13. **Site search:** Pagefind, one index per language, fallback text included
    ([[FR-001-site-search]]). English text in a Spanish index may match less
    well. Accept this and test it with the query list.
14. **Translated pages** are canonical to themselves, with mutual `hreflang`
    links and `x-default` pointing to English. **Fallback pages** are canonical
    to the English page and appear in neither `hreflang` nor the sitemap.

### Chinese and right-to-left scripts

15. **Chinese:** `zh-Hans` or `zh-Hant` as language code and the same in lower
    case as prefix. This leaves room for the other script and avoids the URL
    helper error that Claude's test found with the short path `zh`. Use system
    fonts. Chinese is exempt from the limit of one person-day
    ([inbox note](https://github.com/isaqb-org/atrium/blob/9bec4490af/sys42/spec/inbox/languages/new-language-without-technology-change.md)), but must still work
    without a code change.
16. **Right-to-left scripts** are out of scope
    ([[GOAL-005-multilingual-platform]]). Use logical CSS properties from the
    start anyway, because they cost almost nothing now.

## Migration

Counted in the live sitemaps on 2026-12-16:

| | Addresses | Need a 301 |
|---|---|---|
| English | 425 | Without a prefix: none, except cleaned-up slugs. With `/en/`: all, through about 19 pattern rules |
| German | 350 | 173, because their path differs from every English one |

- 78 of the 173 are tag, category, location and similar archive pages. If the
  new site drops such pages, each redirects to the closest remaining page.
- Clean up poor English slugs before launch, because every language inherits
  them. Example: the German privacy page is paired with
  `/privacy-policy-copy-2020/`.
- The host must answer with real HTTP 301s. Astro's own redirects on a static
  site are HTML refresh pages. Generate the redirect file at build time from
  one list of old and new addresses.

## Where the four answers disagreed

| Topic | Positions | Chosen |
|---|---|---|
| English prefix | None: Claude, Codex, agy. `/en/`: Perplexity | Open. Recommended: no prefix |
| Slugs | Translated: Claude, Codex. English: agy, Perplexity | English |
| Data records | One file: Claude, Codex. One per language: agy. Not discussed: Perplexity | One file |
| Chinese prefix | `/zh/`: Claude, agy. `/zh-hans/`: Codex | `/zh-hans/` |
| Language hint | Optional banner: Claude, agy. Banner that remembers: Perplexity. Not mentioned: Codex | None |

## Open questions

1. **Does English get the prefix `/en/`?** To be decided by the product owners
   and the infrastructure stakeholders, before the routing is built:
   [[ISS-015-does-english-get-the-address-prefix-en]].
2. **What about content that exists only in German?** All four answers assume
   an English version. Among pages, blog posts and news, one news item is
   German only. Proposal: every page needs an English version.
3. **When does a page count as a fallback page?** On a Spanish provider page
   with an English description, the main text is English. Proposal: name one
   main field per page type. If it falls back, the page is a fallback page.
4. **How do editors notice outdated translations?** No answer solves this.
   Proposal: each translation records the English version it is based on, and
   the build lists those that are behind.
5. **Simplified or Traditional Chinese?** It decides the language code and the
   prefix. It can wait until Chinese gets a date.
6. **Who hosts the site?** The wiki has no hosting decision yet.
7. **Where is the redirect requirement?** "Existing addresses keep working or
   redirect" is agreed in [[SRC-024-atrium-s-front-door-is-www-isaqb-org]], but
   it has no page of its own yet.

## Evidence

- **Tested in small prototypes** by Claude and Codex: fallback pages, the
  switcher, a new language with one list entry, Chinese search. Not tested
  there: interface texts, date formats, a realistic amount of content.
- **Proposals without a source** in the four answers: the solutions proposed
  in open questions 2, 3 and 4.
