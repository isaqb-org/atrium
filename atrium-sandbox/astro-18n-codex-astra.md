# Language-specific URLs and internationalisation for www.isaqb.org

Research by Codex, 16 December 2026. Based on the iSAQB relaunch requirements, live WordPress pages, linked documentation and local tests with [Astro 7.5.2](https://github.com/withastro/astro/releases/tag/astro%407.5.2), the stable release checked on npm, and Pagefind 1.6.0 Extended. **Verified** identifies observations and documented behaviour. **Recommendation** identifies design judgements.

## a. Should English have a URL prefix?

**Verified.** [Astro supports both schemes](https://docs.astro.build/en/guides/internationalization/#prefixdefaultlocale) and defaults to `prefixDefaultLocale: false`. Its guide leaves the choice to the project. The live site uses [English at `/`](https://www.isaqb.org/) and [German at `/de/`](https://www.isaqb.org/de/). Both [English trainings](https://www.isaqb.org/trainings/) and [German trainings](https://www.isaqb.org/de/trainings/) use `trainings/`.

**Recommendation.** Keep English unprefixed, German under `/de/`, then add `/es/` and `/fr/`. Prefixing every language simplifies path handling but moves every English URL. Reserve locale prefixes to prevent collisions. Inventory WordPress URLs and test that each still works or returns one HTTP 301 to its successor. Configure redirects at the host or through a supported adapter. [Plain static Astro redirects](https://docs.astro.build/en/guides/routing/#redirects) use HTML refresh.

## b. Should slugs be translated?

**Verified.** The site already pairs [English `service/contact/`](https://www.isaqb.org/service/contact/) with [German `de/service/kontakt/`](https://www.isaqb.org/de/service/kontakt/). [Astro’s recipe](https://docs.astro.build/en/recipes/i18n/#translate-routes) maps translated paths. [Google recommends familiar words](https://developers.google.com/search/docs/crawling-indexing/url-structure) in the reader’s language.

**Recommendation.** Preserve established paths. Allow local slugs for new pages. Give translations one stable page ID and store each localized path separately. Use [`getStaticPaths()`](https://docs.astro.build/en/guides/routing/#dynamic-routes) in `[...path].astro` to build every page and locale. Generate ordinary links in the shared layout from the same ID so switching languages works without JavaScript. Check for duplicate paths and retain old slugs as redirects. This maintenance is the cost of readable URLs.

## c. What does Astro provide?

**Verified.** [Astro i18n](https://docs.astro.build/en/guides/internationalization/#fallback) supports `locales`, `defaultLocale`, prefix rules and `fallback: { de: 'en' }`. The default `routing.fallbackType` redirects to English. `rewrite` keeps the requested URL. Both static builds created `/de/service/contact/` despite the existing German `kontakt/` page. Fallback matches paths. [`astro:i18n`](https://docs.astro.build/en/reference/modules/astro-i18n/) provides `getRelativeLocaleUrl()`, `getAbsoluteLocaleUrl()` and their list variants. `Astro.currentLocale` identifies the URL locale.

**Recommendation.** Derive Astro settings, navigation, search and metadata from one locale list. Generate missing versions explicitly using the English path under the requested prefix until a local slug exists. Redirect that temporary path when it changes. The project owns the mapping and visible notices. For interface messages, [i18next](https://github.com/i18next/i18next/releases) and [Paraglide JS](https://github.com/generaltranslation/paraglide-js) both published npm releases in December 2026. [astro-i18next](https://github.com/yassinedoghri/astro-i18next/releases) last published in March 2023. Release activity is evidence of maintenance. Astro compatibility was not tested for these libraries.

## d. How should content, fallback and search work?

**Verified.** [Astro collections](https://docs.astro.build/en/guides/content-collections/) support folder-based queries and schema validation. [Pagefind](https://pagefind.app/docs/multilingual/) selects separate indexes by `<html lang>`.

**Recommendation.** Use `pages/en/contact.md` and `pages/de/contact.md` for prose so translators edit independently. Keep short records together with shared facts and fields such as `description.en`. Resolve `local?.description ?? english.description` and return the source language too. Omit optional fields missing in both. Show a localized notice beside each fallback field or once above a fallback article. Mark English passages `lang="en"` and keep the requested locale on `<html>`. Index the rendered HTML, including fallback text. Reading and switching work without JavaScript. Pagefind search requires it. Validate missing translations at build time because separate files can drift.

## e. Should the first visit follow browser language?

**Verified.** [Astro’s preferred locale properties](https://docs.astro.build/en/guides/internationalization/#browser-language-detection) require on-demand rendering. [Google discourages automatic switching](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) because it can hide versions from people and crawlers.

**Recommendation.** Serve English at `/` and respect every explicit URL. Keep the switcher prominent. Some visitors will need an extra click.

## f. How should search engines see fallback pages?

**Verified.** [Google treats untranslated main content as duplicate content](https://developers.google.com/search/docs/specialty/international/localized-versions) and [recommends consistent canonical signals](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). [Astro’s sitemap integration](https://docs.astro.build/en/guides/integrations-guide/sitemap/#filter) supports filtering.

**Recommendation.** Give genuine translations, including those with occasional English fields, self-canonicals and sitemap entries. Emit reciprocal absolute `hreflang` links including each page itself. Use English for `x-default`. Point full English copies to the English canonical and omit those copies from `hreflang` and the sitemap. They remain searchable locally but may have little independent visibility on Google.

## g. What would Chinese and right-to-left scripts add?

**Verified.** Astro built `/zh-hans/联系/` and `/zh-hant/聯繫/`. [Pagefind Extended](https://pagefind.app/docs/multilingual/#specialized-languages), the default with `npx pagefind`, segments unspaced Chinese text and queries without stemming. Local API tests found `软件架构` and English fallback text in separate `zh-Hans` and `zh-Hant` indexes. A term unique to the English page returned no Chinese results.

**Recommendation.** Choose the script with editors. Use [BCP 47](https://www.w3.org/International/articles/language-tags/) `zh-Hans` for Simplified or `zh-Hant` for Traditional in `lang` and `hreflang`. Use lowercase URL prefixes. Allow UTF-8 slugs and test percent-encoded links at the host. Select [script-appropriate fonts](https://www.w3.org/International/questions/qa-css-lang) with `:lang()`, system fonts or [Noto CJK](https://github.com/notofonts/noto-cjk) SC/TC. Large web fonts increase downloads. Start with `word-break: normal` and `line-break: auto`. Check [punctuation and wrapping](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-break) on narrow screens and search terminology with native readers.

For Arabic or Hebrew, store direction in the locale list, set [`dir="rtl"` on `<html>`](https://www.w3.org/International/questions/qa-html-dir), use logical CSS properties and isolate mixed text with `<bdi>` or `dir="auto"`. Mark English fallback blocks `dir="ltr"`. Test navigation arrows, forms, names and certification codes. The first RTL layout needs additional review.

**One-day target.** Adding `es` to one list produced working static fallback pages and switcher links in a small prototype. Time a full Spanish or French rollout using only translations and one list entry. The one-person-day limit remains unverified, particularly for a new script.
