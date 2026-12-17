# Research Summary: Language-Specific URLs and Internationalisation (i18n) in Astro

- **Date:** 2026-12-16
- **Target system:** Relaunch of `www.isaqb.org` (currently WordPress) as a static site built with Astro (`output: "static"`)
- **Astro baseline:** **Astro 7.5.2** (current stable release on npm, verified 2026-12-16)
- **Languages:** English (`en`, default) and German (`de`, currently under `/de/`) at launch; Spanish (`es`) and French (`fr`) next; Italian (`it`), Dutch (`nl`), and Chinese (`zh-Hans`) may follow. Left-to-right scripts at launch; possible right-to-left later.

## Requirements Referenced

1. Adding a language takes only the translations plus one entry in a list of languages (no change to code, templates, or layout; ≤ 1 person-day of technical work).
2. A missing translation falls back to English with a visible note — including single fields (e.g., an optional description in a data record).
3. A language switcher on every page keeps the visitor on the same page in the other language.
4. Existing URLs keep working or redirect with HTTP 301.
5. Pages are readable without JavaScript.
6. Site search covers only the current language, including fallback text.

---

## a. URL Scheme

**Recommendation:** Use **`prefixDefaultLocale: false`** — English unprefixed (`/trainings/`), all other languages prefixed (`/de/trainings/`, `/es/trainings/`, `/fr/trainings/`, …).

**Reason:** Live checks of `www.isaqb.org` confirm that English already lives unprefixed at the root (`/`, `/about/`, `/certifications/`, `/trainings/`, `/partners/`, `/blog/`, `/service/contact/`), `/en/` returns HTTP `404`, and German sits under `/de/`. Astro's default is `prefixDefaultLocale: false` (since `astro@3.5.0`, current in `7.5.2`); Astro documents both options and does not require prefixing the default locale. Keeping English unprefixed preserves 100% of existing English URLs and inbound links without mass 301 redirects (Req. 4), matches today's `/de/` prefix, and avoids a redirect hop on `/` (which in static Astro otherwise emits a `<meta http-equiv="refresh">` HTML file unless handled at the web host).

**Main drawback:** Slightly asymmetric routing (an optional `[...locale]` parameter instead of uniform `[locale]`), analytics/logs cannot filter English traffic by an `/en/` prefix, and top-level English slugs must never collide with future ISO locale codes (`de`, `es`, `fr`, `it`, `nl`, `zh`).

**Sources:**
- [Astro i18n Routing Guide — `prefixDefaultLocale` (Astro 3.5–7.5)](https://docs.astro.build/en/guides/internationalization/#prefixdefaultlocale)
- [Astro Configuration Reference — `i18n.routing` (Astro 7.5)](https://docs.astro.build/en/reference/configuration-reference/#i18nrouting)

---

## b. Translated Slugs and Page Linking

**Recommendation:** **Do not translate URL slugs** in the new canonical URL scheme — use canonical English ASCII slugs under every locale prefix (e.g., `/de/certifications/`, `/es/certifications/`, `/zh/certifications/`), and configure **host-level HTTP 301 redirects** from today's translated German WordPress URLs (e.g., `/de/zertifizierungen/` → `/de/certifications/`, `/de/ueber-uns/` → `/de/about/`, `/de/trainings/training-finden/` → `/de/trainings/find-a-training/`) to satisfy Req. 4.

**Reason:** Today's `www.isaqb.org/de/` already mixes translated slugs (`/de/ueber-uns/`, `/de/zertifizierungen/`, `/de/zertifizierungen/pruefungen/`, `/de/unsere-partner/`, `/de/service/kontakt/`) with English ones (`/de/trainings/`, `/de/blog/`, `/de/events/`, `/de/service/`). Canonical English slugs satisfy Req. 1 (adding ES/FR/IT/NL/ZH requires no route-translation map or slug-collision checks and works cleanly for Chinese), make the language switcher (Req. 3) a deterministic prefix swap via `astro:i18n`, and match `@astrojs/sitemap`'s suffix-based alternate matching. *(If translated slugs were kept, Astro's i18n recipe links page versions via a shared `translationId` + localized `slug` in Content Collection frontmatter or a route map in `src/i18n/ui.ts`, queried in `getStaticPaths()`, the switcher, and `<link rel="alternate">`.)*

**Main drawback:** Existing German translated URLs incur a one-time 301 redirect hop and lose German keywords in the URL path (minor SEO impact compared to `<title>`, `<h1>`, and page content).

**Sources:**
- [Astro i18n Recipe — Content Collections & Translate Routes (Astro 7.5)](https://docs.astro.build/en/recipes/i18n/#translate-routes)
- [Astro Routing Guide — Configured Redirects (Astro 7.5)](https://docs.astro.build/en/guides/routing/#redirects)

---

## c. Astro Built-In i18n vs. Own Code and Maintained Libraries

**What Astro 7.5.2 covers natively:**
- `i18n` configuration (`defaultLocale`, `locales`, custom locale paths, `fallback`, `routing: { prefixDefaultLocale, redirectToDefaultLocale, fallbackType: "redirect" | "rewrite" }` or `routing: "manual"`).
- `Astro.currentLocale` (works in static builds) and `astro:i18n` URL helpers (`getRelativeLocaleUrl`, `getAbsoluteLocaleUrl`, `getRelativeLocaleUrlList`, `getAbsoluteLocaleUrlList`, `getPathByLocale`, `getLocaleByPath`, `pathHasLocale`, `normalizeTheLocale`).
- SSR-only features (unavailable in static output): `Astro.preferredLocale`, `Astro.preferredLocaleList`, `i18n.domains`, and runtime middleware helpers.
- **Important limitation of `fallbackType: "rewrite"` (since `astro@4.15.0`):** In static builds, Astro writes a verbatim copy of the English HTML into `dist/<locale>/...` — English navigation, `<html lang="en">`, and **no visible fallback note**. That fails Req. 2 (visible fallback notice + field-level fallback) and Req. 6 (search scoped to current language). Likewise, `redirects` in `astro.config.mjs` generates `<meta http-equiv="refresh">` HTML files in plain static builds unless a host adapter or server/CDN config (`_redirects`, Apache/Nginx, Cloudflare) emits real HTTP 301s (Req. 4).

**Recommendation:**
- Use **Astro's built-in `i18n` config + `astro:i18n`** for locale registration and URL helpers.
- Write a **small internal TypeScript i18n layer (~150 LoC)** for `getStaticPaths()` fallback page synthesis, visible fallback banners, field-level fallback, `<LanguageSwitcher>` (plain `<a>` links, zero JS → Req. 5), and `<head>` canonical/`hreflang` tags.
- For UI chrome strings: start with plain TypeScript/JSON dictionaries (per Astro's official recipe) or add **`@inlang/paraglide-js`** (`3.5.1`) if pluralisation, ICU interpolation, and compile-time tree-shaken type-safe messages are needed.
- For static site search (Req. 6): use **Pagefind** (automatically partitions indexes by `<html lang>`).

**Library maintenance status (verified on npm, 2026-12-16):**
- **Actively maintained:** `@inlang/paraglide-js` (`3.5.1`, published 2026-12-09), `i18next` (`27.2.13`, published 2026-12-15), `astro-i18n-aut` (`0.8.1`, published 2026-09-18, `peerDependencies.astro: "^5.0.0 || ^6.0.0 || ^7.0.0"` — useful only if you want automated page duplication instead of `[...locale]` dynamic routes).
- **Avoid:** `astro-i18next` (`1.0.0-beta.21`, last published 2023-03-09 — abandoned), `astro-i18n` (`2.2.4`, last published 2024-01-23 — stale).

**Main drawback:** Maintaining ~150 LoC of custom routing/fallback glue across future Astro major releases instead of relying solely on Astro's built-in `fallbackType: "rewrite"`.

**Sources:**
- [Astro i18n Routing Guide (Astro 7.5)](https://docs.astro.build/en/guides/internationalization/)
- [`astro:i18n` API Reference (Astro 7.5)](https://docs.astro.build/en/reference/modules/astro-i18n/)
- [Astro Configuration Reference — `i18n.routing.fallbackType` (Astro 7.5)](https://docs.astro.build/en/reference/configuration-reference/#i18nroutingfallbacktype)
- [Paraglide JS](https://inlang.com/m/gerre34r/library-inlang-paraglideJs)
- [Pagefind Multilingual Search](https://pagefind.app/docs/multilingual/)

---

## d. Content Organisation and Field-Level Fallback

**Recommendation:** Organise Content Collections as **one folder per language inside each collection** (`src/content/<collection>/<locale>/<slug>.{md,mdx,yaml,json}`, e.g. `src/content/pages/en/about.md`, `src/content/pages/de/about.md`) with identical relative paths across locales, loaded via Astro's Content Layer (`glob()` in `src/content.config.ts`) and rendered by a single dynamic route per collection (`src/pages/[...locale]/[...slug].astro`) iterating over one shared `LOCALES` array.

**Field-level fallback:** Validate English (`en`) records against the full Zod schema; validate non-English data records against a `.partial()` schema so translators only provide translated fields. At build time, a generic `resolveEntry(collection, locale, slug)` helper merges `localized ?? en` field-by-field and returns `{ data, isPageFallback, fallbackFields: Set<string> }`. Templates keep localized chrome and `<html lang={locale}>`, wrap fallback content or fallback fields in `lang="en"` (for screen readers) alongside a visible fallback note (Req. 2). Because `<html lang={locale}>` stays in the visitor's active language, Pagefind automatically indexes English fallback text inside that language's search index (Req. 6).

**Reason:** Clean per-language Git diffs and pull requests (translators never touch other languages' files), scales cleanly to 7+ languages without bloated multi-language files, matches Astro's official i18n recipe, and satisfies Req. 1 (adding a language = translation files + one entry in `LOCALES`).

**Main drawback:** Renaming or removing fields/slugs in `en/` can leave orphaned files or stale keys in translation folders unless caught by a CI check comparing every locale against `en/`.

**Sources:**
- [Astro i18n Recipe — Use Collections for Translated Content (Astro 7.5)](https://docs.astro.build/en/recipes/i18n/#use-collections-for-translated-content)
- [Pagefind Multilingual Search](https://pagefind.app/docs/multilingual/)

---

## e. Default Language on First Visit (Browser-Language Redirect)

**Recommendation:** **Do not auto-redirect by browser language (`Accept-Language`)** on first visit. Serve English at `/` (matching today's `www.isaqb.org`), provide a prominent zero-JS language switcher in the header, and optionally offer a non-blocking, dismissible client-side banner suggesting a matching language when JS is available.

**Reason:** `Astro.preferredLocale` only works in on-demand SSR, not static sites; client-side JS redirects break Req. 5 (no-JS readability) and cause layout flash; edge/CDN `Accept-Language` redirects break shared links and cache efficiency (`Vary: Accept-Language`); and Google Search Central explicitly advises against automatic IP/browser-language redirects because Googlebot crawls without locale headers and may fail to discover and index localized pages.

**Main drawback:** First-time German, Spanish, or French visitors who type `www.isaqb.org` directly land on English and must click the switcher once (organic search traffic is already routed to `/de/`, `/es/`, `/fr/` via `hreflang`).

**Sources:**
- [Astro i18n Routing Guide — Browser Language Detection (Astro 7.5)](https://docs.astro.build/en/guides/internationalization/#browser-language-detection)
- [Google Search Central — Managing Multi-Regional & Multilingual Sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)

---

## f. SEO: `hreflang`, Canonical URLs, and Sitemap for Fallback Pages

**Recommendation:**
1. **Translated pages** (including pages where only minor optional fields fall back to English): Emit a **self-referencing `<link rel="canonical">`**, reciprocal `<link rel="alternate" hreflang="<lang>">` links in `<head>` for **genuinely translated locales only** (use language-only tags `en`, `de`, `es`, `fr` — or script tags like `zh-Hans` — rather than today's restrictive `en-GB`/`de-DE`), plus `hreflang="x-default"` pointing to the English URL; include the page in the XML sitemap.
2. **Whole-page fallback pages** (e.g., `/es/some-page/` rendering an English body): Set **`<link rel="canonical">` pointing to the English master URL**, **omit the fallback URL from every page's `hreflang` cluster**, and **exclude it from the sitemap** via `@astrojs/sitemap`'s `filter` option (`@astrojs/sitemap@3.7.8`). Avoid `@astrojs/sitemap`'s built-in `i18n` option when fallback pages exist, because it pairs alternates blindly by URL path suffix rather than translation status; generate `hreflang` in HTML `<head>` from the collection resolver instead.

**Reason:** Google Search Central specifies that localized URLs are considered duplicate content if the main content remains untranslated, and that `hreflang` clusters must be reciprocal and reference only canonical, indexable translated URLs. Separating SEO metadata (`canonical` + sitemap exclusion) from `<html lang={locale}>` keeps fallback pages accessible to visitors and searchable via Pagefind (Reqs. 2, 6) without creating duplicate-content penalties.

**Main drawback:** Maintaining two visibility rules (fallback pages exist for users and Pagefind, but are omitted from `hreflang` and the sitemap), requiring a shared `isPageFallback` manifest used by both `<Head>` and `sitemap({ filter })`.

**Sources:**
- [Astro Sitemap Integration — `i18n` & `filter` (`@astrojs/sitemap@3.7.8`, Astro 7.5)](https://docs.astro.build/en/guides/integrations-guide/sitemap/#i18n)
- [Google Search Central — Tell Google About Localized Versions (`hreflang`)](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Google Search Central — Managing Multi-Regional & Multilingual Sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)

---

## g. Non-Latin Scripts (Chinese) and Future Right-to-Left (RTL) Support

**Recommendation:** Prepare for Chinese (`zh-Hans`) up front via five low-cost conventions — BCP 47 script tags, system CJK font fallback, CJK-safe line breaking, ASCII slugs, and Pagefind's extended build — and write CSS with **logical properties** from day 1 so adding RTL later stays within Req. 1.

**What Chinese needs in Astro & companion tools:**
1. **Locale codes:** Use the explicit BCP 47 script tag **`zh-Hans`** (Simplified Chinese; and `zh-Hant` if Traditional is added later) in `<html lang>` and `hreflang` rather than bare `zh`. Google Search Central explicitly supports `zh-Hans`/`zh-Hant` for script-wide targeting across regions, and browsers need `lang="zh-Hans"` to resolve Unicode Han-unification glyph variants (Simplified vs. Traditional vs. Japanese). In `astro.config.mjs`, use Astro's custom locale paths (`{ path: "zh", codes: ["zh-Hans", "zh-CN", "zh"] }`, or `path: "zh-hans"` if Traditional may follow) to keep URL prefixes short and lowercase.
2. **Fonts:** Astro's stable Fonts API (`fonts` in `astro@7.5.2`) defaults to `subsets: ["latin"]` and self-hosts fonts (GDPR-safe). Do **not** self-host a full CJK webfont globally (tens of thousands of glyphs → multi-MB WOFF2 files). Keep the brand Latin webfont for Latin text and technical terms (`iSAQB`, `CPSA-F`), and apply a **system CJK font stack** (`"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif`) scoped to `:lang(zh)` (zero download cost). If brand typography requires a CJK webfont, serve `unicode-range`-sliced subsets loaded only on Chinese pages and never with `preload`.
3. **Line breaking & CJK typography:** Keep `word-break: normal` (browsers natively wrap between CJK ideographs; avoid `word-break: break-all`, which breaks embedded Latin terms like `CPSA-F` mid-word), pair with `overflow-wrap: break-word` for long URLs/identifiers and `line-break: strict` for proper CJK punctuation wrapping (*kinsoku*), use taller `line-height` (~1.7–1.8), and avoid `font-style: italic` (synthetic oblique looks poor on CJK) and fixed-width buttons/nav items.
4. **URL slugs:** Canonical English ASCII slugs under `/zh/` (per **b**, e.g. `/zh/certifications/`) require zero extra work, prevent ugly percent-encoded UTF-8 URLs (`%E8%AE%A4%E8%AF%81`) in logs and redirect files, and avoid macOS/Linux Git Unicode normalization (NFC vs. NFD) filename issues.
5. **Static site search (Pagefind):** Pagefind's extended release (the default when running `npx pagefind`) supports Chinese out of the box with UI translations and **dictionary-based word segmentation** for unspaced CJK text (no stemming, since Chinese is uninflected). Verify `lang="zh-Hans"` vs. `lang="zh-cn"` in a build test (Pagefind's docs list `zh`, `zh-cn`, `zh-tw` explicitly; its matcher maps `zh*` tags to the Chinese segmenter).

**What right-to-left (RTL) scripts (e.g., Arabic `ar`, Hebrew `he`) would add later:**
- **Locale config & HTML attributes:** Add `dir: "ltr" | "rtl"` to the single `LOCALES` config and render `<html lang={locale} dir={dir}>`; set `dir="ltr"` on English fallback blocks (`<article lang="en" dir="ltr">`) and wrap inline Latin tokens/URLs/numbers (`CPSA-F`, version numbers) in `<bdi>` to prevent bidirectional reordering glitches.
- **CSS Logical Properties:** Replace all physical directional CSS (`margin-left`, `padding-right`, `text-align: left`, `border-left`, `left`/`right`) with logical equivalents (`margin-inline-start`, `padding-inline-end`, `text-align: start`, `border-inline-start`, `inset-inline-start` — or Tailwind `ms-*`/`me-*`/`ps-*`/`pe-*`/`start-*`/`end-*`). Adopting logical properties from launch costs almost nothing and preserves Req. 1; retrofitting physical stylesheets later would require template/CSS rewrites exceeding 1 person-day.
- **Iconography & widgets:** Mirror directional icons (chevrons, back/next arrows, breadcrumb dividers) under `[dir="rtl"]`, while keeping non-directional icons (logos, clocks, checkmarks) unmirrored. Verify third-party components and search UI in RTL (Pagefind ships Arabic `ar` UI + stemming and Hebrew `he` UI, though custom site CSS wrapping Pagefind must use logical properties).

**Main drawback:** Disciplined upfront authoring (system-font fallback testing on macOS/Windows/Linux, CJK typography QA, and strict CSS logical properties across all components/custom CSS) adds minor initial effort before Chinese or RTL languages exist.

**Sources:**
- [Astro Fonts Guide — `fonts` & `subsets` (Astro 7.5)](https://docs.astro.build/en/guides/fonts/)
- [Astro i18n Routing Guide — Custom Locale Paths (Astro 7.5)](https://docs.astro.build/en/guides/internationalization/#custom-locale-paths)
- [Astro i18n Recipe — Resources (Language Tags & RTL, Astro 7.5)](https://docs.astro.build/en/recipes/i18n/#resources)
- [Pagefind Multilingual Search — Specialized Languages (Chinese)](https://pagefind.app/docs/multilingual/)
- [W3C — Choosing a Language Tag](https://www.w3.org/International/questions/qa-choosing-language-tags)
- [MDN — CSS Logical Properties and Values](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values)
- [RTL Styling 101 (referenced by Astro docs)](https://rtlstyling.com/posts/rtl-styling)

---

## Verification vs. Inference

### Verified directly (2026-12-16)
- **npm package versions & maintenance:** `astro@7.5.2`, `@astrojs/sitemap@3.7.8`, `@inlang/paraglide-js@3.5.1` (published 2026-12-09), `i18next@27.2.13` (published 2026-12-15), `astro-i18n-aut@0.8.1` (published 2026-09-18, `peerDependencies.astro: "^5.0.0 || ^6.0.0 || ^7.0.0"`), `astro-i18next@1.0.0-beta.21` (published 2023-03-09), `astro-i18n@2.2.4` (published 2024-01-23).
- **Live `www.isaqb.org` inspection:**
  - `https://www.isaqb.org/` returns `200 OK`, `<html lang="en-GB">`, canonical `/`, `hreflang` `en-GB` & `de-DE` (no `x-default`), and still returns `200 OK` when sent `Accept-Language: de-DE,de;q=0.9` (no auto-redirect).
  - `https://www.isaqb.org/en/` returns `404 Not Found`.
  - `https://www.isaqb.org/de/` returns `200 OK`, `<html lang="de-DE">`, canonical `/de/`, with mixed translated and English slugs (e.g., `/de/ueber-uns/`, `/de/zertifizierungen/`, `/de/trainings/training-finden/`, `/de/unsere-partner/` vs. `/de/trainings/`, `/de/blog/`, `/de/events/`, `/de/service/`).
  - `robots.txt` declares Yoast sitemaps at `/sitemap_index.xml` and `/de/sitemap_index.xml`.
- **Official documentation retrieved live (`200 OK`):** Astro i18n guide (`prefixDefaultLocale` default `false`, `fallbackType: "rewrite"` static HTML copy behavior, `Astro.preferredLocale` SSR-only, custom locale paths), `astro:i18n` reference, Astro routing guide (static `redirects` emits `<meta http-equiv="refresh">` unless adapter/host emits HTTP 301), Astro Fonts guide (`fonts` API, `subsets: ["latin"]` default, self-hosting), `@astrojs/sitemap` (`i18n` & `filter`), Pagefind multilingual docs (`<html lang>` partitioning; UI + stemming for EN/DE/ES/FR/IT/NL/AR; UI for HE; UI + word segmentation for ZH in the default extended release), W3C language-tag guide, MDN CSS Logical Properties, RTL Styling 101.
- **Google Search Central guidance (via search + live `200 OK` doc URLs):** No auto-redirect on IP/browser language, self-referencing canonicals on translations, reciprocal `hreflang`, untranslated localized pages treated as duplicates, `zh-Hans`/`zh-Hant` script codes supported in `hreflang`.

### Inferred / architectural recommendations
- Choosing canonical English ASCII slugs + host-level 301 redirects over translated slugs (inferred from Reqs. 1–4, 7-language roadmap including Chinese, and `@astrojs/sitemap`'s suffix matching).
- Replacing built-in `fallbackType: "rewrite"` with ~150 LoC of custom `getStaticPaths()` + `.partial()` Zod field-level fallback glue (inferred from Reqs. 1, 2, 5, 6).
- Combining `<html lang={locale}>` + `<article lang="en">` with canonical-to-English + sitemap/`hreflang` exclusion for whole-page fallbacks (inferred by combining Pagefind's `<html lang>` partitioning with Google's duplicate-content rules).
- Switching from regional `hreflang` (`en-GB`/`de-DE`) to language/script tags (`en`, `de`, `es`, `fr`, `zh-Hans`) (inferred from iSAQB's international audience).
- Using system CJK font stacks over self-hosted CJK webfonts and adopting CSS logical properties from day 1 for future RTL readiness (inferred from static performance constraints and Req. 1).
