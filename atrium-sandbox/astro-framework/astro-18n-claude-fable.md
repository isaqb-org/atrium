# i18n and language URLs in Astro: recommendation

Status: research by Claude (Fable 5.2), 2026-12-16. Question: what is the
recommended practice for language-specific URLs and internationalisation
(i18n) in the Astro framework, for the relaunch of www.isaqb.org?

**Use Astro's i18n routing with a prefix for every language including English, translated slugs, and one content file per language. Write the fallback yourselves (about 50 lines).** Astro's built-in fallback works on whole pages only.

This applies to Astro 7.5.2, the current version (npm, 15 Dec 2026).

- **[V]** = verified in docs, on the live site or in a test build.
- **[I]** = inferred by Claude.

The throwaway prototype had three pages and two data records. Adding Spanish took one list entry and no other change. [V]

## a. URL scheme: a prefix for every language

Revised 2026-12-16. The first version recommended English without a prefix, to avoid redirects. The user prefers prefixes for all languages, because a stakeholder expects regional variants such as US and British English. The formal decision is tracked in [[ISS-015-does-english-get-the-address-prefix-en]].

Use `/en/about/`, `/de/…`, `/es/…`, with `prefixDefaultLocale: true` and `trailingSlash: 'always'`.

- **Reason:** all languages follow one pattern, and `/en/` is a clear home for generic English next to `/en-us/` or `/en-gb/`. Regional variants would also work with English at the root, so they support this choice but don't force it. [I]
- **Astro's position:** both schemes are [supported](https://docs.astro.build/en/guides/internationalization/#prefixdefaultlocale). No prefix is the default, and the docs recommend neither. [V]
- **Drawback:** every English address changes. Today English is at the root, German is under `/de/`, and `/en/` returns 404. The sitemaps list 425 English URLs, none with a language prefix. [V]
- **Redirects:** where the slug stays the same, one host rule can cover all pages: a path without a known language prefix goes to `/en/` plus the same path, by 301. Files and images must be excluded. Changed slugs need their own rules. [I]
- **Home page:** `/` redirects to `/en/`. Astro's `redirectToDefaultLocale` produced only a two-second meta refresh in a static build [V], so this also needs a rule at the host.
- **301s in general:** a plain static build turns Astro's `redirects` into [meta-refresh pages, not 301s](https://docs.astro.build/en/guides/routing/#configured-redirects). [V] Real 301s need a supported adapter or rules at the host.

**Regional variants** (tested with `en-us` and `de-at`):

- **Codes:** use `en-GB` for British English, not `en-UK`. Google accepts only [ISO 3166-1 region codes](https://developers.google.com/search/docs/specialty/international/localized-versions), and the code for the United Kingdom is GB. [V] Addresses are lower case: `/en-gb/`.
- **Keep the generic version:** `/en/` stays, as Google advises for users from other regions. [V] Add a region only where content really differs.
- **Fallback chain:** a region falls back to its language, then to English: `de-at` → `de` → `en`. This needs one more field, `fallback`, in the language list, and worked in the prototype. [V] Astro's built-in fallback was not used.
- **Visible note:** show it only when the fallback changes the language, not from `en-us` to `en`. [I]
- **SEO:** a regional page without its own content gets the page it falls back to as canonical, and no hreflang or sitemap entry. [I]
- **Drawback:** each region adds a full set of pages, mostly copies, and one more entry in the switcher. Pagefind builds a separate index for each region. [V]

## b. Slugs: translate them, optionally per page

- **Reason:** German slugs are already translated, for example `/about/` → `/de/ueber-uns/` and `/imprint/` → `/de/impressum/` (today's addresses). [V] Keeping them avoids redirects. `/de/trainings/` exists and `/de/schulungen/` does not, so keep `trainings`. [V] Google [accepts localised words in URLs](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites). [V]
- **How:** Astro has no built-in slug translation. Its [recipe](https://docs.astro.build/en/recipes/i18n/#translate-routes) uses a hand-written route map. [V] The suggestion here is an optional `path` field in each translated file instead.
- **Linking versions:** use the same file name in every language folder. The switcher, hreflang and fallback all use that key. This worked in the prototype. [V]
- **Drawback:** an untranslated page uses the English slug (`/es/about/`). If its translation later gets its own slug, it needs a 301. Reusing English slugs for new languages avoids this. [I]

## c. Built-in i18n: use it for configuration and helpers, not fallback

| Need | Astro 7.5.2 |
|---|---|
| Language list, `Astro.currentLocale`, [URL helpers](https://docs.astro.build/en/reference/modules/astro-i18n/) | Built in [V] |
| Fallback for a whole page | Built in, as `redirect` (default) or [`rewrite`](https://docs.astro.build/en/guides/internationalization/#fallback) [V] |
| Fallback for a field, visible note, translated slugs, same-page switcher | Own code [V for the prototype] |
| Interface texts | Own dictionary ([recipe](https://docs.astro.build/en/recipes/i18n/#translate-ui-strings)) or a library [V] |

- **`redirect`:** this produced a two-second meta refresh to the English page, so visitors leave their language. [V]
- **`rewrite`:** this keeps the URL, but `Astro.url.pathname` then returns the English path. Code that reads the language from the URL breaks. [V]
- **Recommendation:** leave `i18n.fallback` unset. Generate all pages from one `[...path].astro` route that loops over the language list.
- **Drawback:** the project maintains and tests this code itself.

**Libraries** (npm and GitHub, 16 Dec 2026) [V]:

- **Maintained:** Paraglide JS 3.5.1, i18next 27.2.13, and astro-i18n-aut 0.8.1, which supports Astro 7.
- **Avoid:** astro-i18next (last release 2023), astro-i18n (January 2024), and @astrolicious/i18n (supports only Astro 4 and 5).

Start without a library. Consider Paraglide if interface texts need plurals or type checking. [I]

## d. Content: one folder per language for pages, one file for data records

- **Pages:** `pages/en/about.md` and `pages/de/about.md`, as in [Astro's recipe](https://docs.astro.build/en/recipes/i18n/#use-collections-for-translated-content). [V]
- **Data records** (such as providers): one file with language maps, for example `description: { en: …, de: … }`. Names, addresses and dates then exist only once. [I]
- **Field fallback:** a helper returns the requested language or English, plus a flag for the note. Mark fallback text with `lang="en"`. This worked in the prototype. [V]
- **Validation:** have the schema require English, plus German where it is mandatory. Don't list languages in the schema, or requirement 1 (a new language needs only translations and one list entry) breaks.
- **Drawback:** there are two patterns to explain to editors. Neither shows when a translation is *outdated*, so that needs a separate check. [I]

**Search:** [Pagefind](https://pagefind.app/docs/multilingual/) builds one index per `<html lang>` and searches only the current one. [V] Fallback pages must therefore keep `<html lang="es">` with `lang="en"` on the English text. All three Spanish fallback pages landed in the Spanish index. [V] English text there will probably be stemmed by Spanish rules, so matches may be weaker. [I] The search itself needs JavaScript, but the pages don't.

## e. First visit: no automatic redirect

Redirect `/` to `/en/` for everyone, whatever the browser language, and show a clearly visible switcher made of plain links.

- **Reason:** Google says to [avoid automatic language redirects](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites). [V] Astro's `preferredLocale` works only for [pages rendered on demand](https://docs.astro.build/en/guides/internationalization/#browser-language-detection), not static ones. [V]
- **Drawback:** German visitors who arrive at `/` need one extra click. A small "Diese Seite auf Deutsch" hint could be added with optional JavaScript.
- **Today's site:** a request with German `Accept-Language` got English, with no server redirect. [V] The switcher's `?noredirect=true` suggests a redirect feature exists. This was not tested in a browser.

## f. SEO: treat fallback pages as copies of the English page

| | Translated page | Fallback page |
|---|---|---|
| Canonical | Itself | English page |
| hreflang | All real translations, itself, and `x-default` → English | None |
| Sitemap | Yes | No |

- **Reason:** Google treats localised pages as duplicates [only if the main content is untranslated](https://developers.google.com/search/docs/specialty/international/localized-versions), and hreflang links must be mutual. [V] It asks for a canonical in the same language or the [best substitute](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). [V] Applying this to fallback pages is an inference. A page with only single fallback fields counts as translated. [I]
- **Sitemap:** `@astrojs/sitemap` 3.7.8 listed fallback pages as real translations. [V] It [matches versions by path](https://docs.astro.build/en/guides/integrations-guide/sitemap/#i18n), so translated slugs won't pair up. [I] Generate the sitemap from the project's own route list, and put hreflang in the page head only.
- **Drawback:** fallback pages will rarely appear in Google under their own language.

## g. Non-Latin scripts: Chinese, and right-to-left later

Added 2026-12-16 as a follow-up question. Tested with Astro 7.5.2 and Pagefind 1.6.0, using two short Chinese pages.

**Chinese fits the recommended architecture without code changes; fonts and layout testing are the real work.** Right-to-left (RTL) scripts add layout work on every page, which is cheap only if it is prepared now.

### Chinese

| Topic | Recommendation | Evidence |
|---|---|---|
| **Locale code** | Decide on Simplified or Traditional first. Use `zh-Hans` or `zh-Hant` in `lang` and hreflang, because plain `zh` leaves the script open. | Google [accepts both codes](https://developers.google.com/search/docs/specialty/international/localized-versions). [V] |
| **URL prefix** | `/zh/`, set with `{ path: 'zh', codes: ['zh-Hans', 'zh-CN'] }`. If both scripts are likely, use `/zh-hans/` and `/zh-hant/` from the start. | `Astro.currentLocale` returned `zh-Hans`. [V] |
| **Fonts** | Use the visitor's system fonts (PingFang SC, Microsoft YaHei, Noto Sans CJK SC). | See below. |
| **Slugs** | Reuse the English slugs (`/zh/about/`). | Chinese slugs built correctly [V], but often turn into long `%E5…` strings when copied. [I] |
| **Search** | Pagefind works with no extra configuration. | See below. |

**Locale helper trap:** the [docs](https://docs.astro.build/en/guides/internationalization/#custom-locale-paths) say to pass the `path` to `getRelativeLocaleUrl()`. In the test `'zh'` threw an error and `'zh-Hans'` worked. [V] The language list therefore needs both a code and a path per entry.

**Fonts:** Astro's [Fonts API](https://docs.astro.build/en/guides/fonts/) can self-host a Chinese font, but it is heavy. Measured with Noto Sans SC in one weight [V]:

- **Fontsource provider:** one file of 1.1 MB.
- **Google provider:** 97 files, 2.4 MB in total. Browsers load only the slices they need, but about 30 characters of sample text already needed 7 slices (214 KB). The font CSS also added about 31 KB (compressed) to each page.

**Line breaking** [I, not tested in a browser]:

- Browsers break Chinese text between characters and handle punctuation, provided `lang` is correct. Avoid global `word-break: keep-all` or `break-all`.
- Don't wrap lines inside a Chinese paragraph in Markdown. Astro keeps the newline [V], and browsers usually show it as an unwanted space.
- Avoid italics, letter-spacing and very small type. Check buttons and menus for odd breaks.

**Search** [V]:

- [Pagefind](https://pagefind.app/docs/multilingual/) segments Chinese but has no stemming for it. Its docs name `zh`, `zh-cn` and `zh-tw`; `zh-Hans` also worked.
- 软件, 架构, 软件架构, 培训课程 and 认证 all found the right pages.
- Matching is loose: the meaningless 件架 also returned both pages.
- It needs Pagefind's extended release, which is the default with `npx pagefind`.
- Traditional Chinese and a realistic amount of content were not tested.

### What right-to-left scripts would add

- **Direction:** set [`dir="rtl"` on `<html>`](https://www.w3.org/International/questions/qa-html-dir), not through CSS. [V] This needs one more field per language. No direction helper was found in Astro's i18n docs, though its documentation theme Starlight [has one](https://starlight.astro.build/guides/i18n/). [V]
- **Layout:** use [logical CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values) (`margin-inline-start`, not `margin-left`). Arrows, breadcrumbs and sliders need mirroring; logos and code don't. [I]
- **Mixed text:** English fallback blocks need `dir="ltr"` as well as `lang="en"`. Wrap names such as "CPSA-F" in `<bdi>` where the order gets mixed up. [I]
- **Fonts and search:** an Arabic or Hebrew font is needed. Pagefind supports stemming for Arabic, but not for Hebrew. [V]
- **Testing:** every template needs a visual check in RTL, so the first RTL language would probably exceed one person-day. [I]

### What to do now

1. Give each entry in the language list `code`, `path`, `label` and `dir`, plus an optional `fallback` (see a) and font stack.
2. Use logical CSS properties from the start. This costs almost nothing now and avoids most of the RTL rework.
3. Plan extra time for Chinese, RTL and other non-Latin scripts. They are an exception to the one-person-day limit (decided 2026-12-16), because fonts, line breaks and search need checking by someone who reads the language. [I]

## Still open

- **Hosting:** it decides how the 301s are done.
- **Redirect list:** 49 English pages were sampled, and three had no German version. Build the full list from both sitemaps, because some slugs differ unexpectedly (`hiral-dave` / `hiral-bhargav-dave`).
- **One person-day per language:** plausible from the prototype, but not proven. It did not cover interface texts or date formats. The limit does not apply to Chinese, RTL or other non-Latin scripts (decided 2026-12-16, see g).
