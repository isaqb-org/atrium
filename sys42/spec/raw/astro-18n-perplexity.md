# i18n and language URLs in Astro: answer by Perplexity

Answer by Perplexity, supplied on 2026-12-16. The wording is unchanged. Only
headings, lists and code formatting were restored after pasting. The answer
came without links to its sources.

---

**Short answer:** Use Astro's built-in i18n routing for URLs and helpers, with `prefixDefaultLocale: true`. Put translations in per-locale content collections, and make the fallback happen at build time at the field level. That field-level fallback is your own code, because Astro only provides page-level fallback. Pagefind's per-language indexing works as you want, but it needs care for English text shown on non-English pages.

## Verified (official docs)

- Astro i18n takes `locales` and `defaultLocale` as required fields. Locale codes can also be mapped to a shared path, for example `{ path: "english", codes: ["en", "en-US"] }`.
- `prefixDefaultLocale` defaults to `false`. Non-default locales always get a prefix, and the file structure under `src/pages` must match the URL structure for all languages.
- With `prefixDefaultLocale: true`, `redirectToDefaultLocale: true` redirects `/` to `/[defaultLocale]/`.
- `i18n.fallback` is a per-locale map such as `{ fr: "en" }`. Astro generates a page in `/fr/` for every page that exists in the fallback locale.
- `fallbackType` defaults to `"redirect"`. `"rewrite"` renders the fallback page's content on the requested URL instead. If no fallback is set, missing pages return a 404.
- `getRelativeLocaleUrl()` and related helpers come from `astro:i18n`.
- `i18n.domains` needs `output: "server"` with an adapter, so it does not apply to a static site.
- Pagefind reads `<html lang>`, indexes each language separately, and loads the matching index in the browser. The Pagefind UI and JS API both behave this way.
- Pagefind works for any language, but stemming varies. Chinese, Japanese and Thai are "specialized": they get word segmentation but no stemming, and only in the extended release. `npx pagefind` uses the extended release by default. Arabic and Hebrew have UI translations.

## Recommendations

**URL prefixes.** Use `prefixDefaultLocale: true`, so English lives at `/en/…`. Every language then has the same structure, and adding a language never changes existing URLs. The cost is that your current unprefixed English URLs must redirect to `/en/…`. Keeping English unprefixed is possible but makes the default special-cased, and it is harder to change later.

**Translated slugs.** Keep slugs identical across languages, for example `/de/pricing/`. Translated slugs need a per-page slug map. That map breaks "translations plus one config entry", complicates language switching and hreflang, and creates redirect work whenever a translator edits a slug. If you want translated slugs for SEO, store the slug as a frontmatter field keyed by a stable page ID. Then resolve every link through one function, and accept that this costs extra effort.

**Content organisation.** Use one content collection per content type, with entries like `src/content/pages/<locale>/<id>.md`. Use a shared stable ID across locales, and use a `src/i18n/<locale>.json` file for UI strings. I did not re-verify the content-collections API for this answer, so check the current docs.

**Missing pages and fields.** Don't rely on Astro's fallback for this. Instead:

- Generate routes with `getStaticPaths` from the full locale × ID matrix, not only from existing translations.
- Resolve each field with a function like `t(entry, locale, field)`, which falls back to English per field.
- Return a `isFallback` flag from that function.
- Render a visible banner and wrap the English text in `lang="en"`.

Astro's fallback handles whole pages only. Its default redirect mode would send `/fr/x/` to `/en/x/`, which doesn't meet your "visible notice" requirement. `rewrite` mode serves the English page at the French URL, but it does not render a notice on its own.

**Built-in routing versus libraries.** Use the built-in routing. It gives you the routing and URL helpers, and you write a small helper for strings. Libraries such as i18next or paraglide mainly add runtime message formatting and plurals, which are more than you need and often rely on JavaScript. If you need plurals or ICU formatting, use `Intl.PluralRules` or a build-time formatter. Avoid anything that needs client JavaScript.

**Language switcher.** Render plain `<a href>` links computed at build time from the current page's stable ID, using `getRelativeLocaleUrl(locale, path)`. This needs no JavaScript. Link to the fallback page when a translation is missing. Do not link to a 404.

**Browser-language detection.** Don't redirect automatically. A redirect on `Accept-Language` needs server logic or client JavaScript, and it conflicts with caching and with Googlebot, which crawls without a language preference. Instead, offer a dismissible suggestion banner with a plain link, and remember the choice. If you want the redirect for `/` only, do it at the CDN or edge. Keep `/` as a static language-picker or an `/en/` redirect.

**SEO.**

- Add self-referencing `<link rel="alternate" hreflang>` entries for every translated version, plus `x-default`.
- Add a canonical URL on each page.
- Set `<html lang>` and `dir` per locale.
- For fallback pages that only show English, either mark them noindex or canonicalise them to the English page. Otherwise they are duplicate content.
- Give each translated sitemap entry its alternates. I did not verify `@astrojs/sitemap`'s i18n option here.

**301 redirects.** I did not verify how Astro's `redirects` option behaves on static output. As far as I know, it emits HTML meta-refresh pages, not HTTP 301. You need real 301s, so configure them at the host level (Netlify `_redirects`, Cloudflare, nginx, and so on). Generate that file from your old-to-new URL map at build time.

**Pagefind.**

- Pagefind picks the index from `<html lang>`. Since fallback pages carry `lang="fr"`, their English text is indexed as French and stemmed wrongly. Pagefind only supports one language per page.
- Your requirement "search covers fallback content in the selected language" works, with that stemming caveat. Tolerate it, or exclude the fallback blocks with `data-pagefind-ignore` if relevance matters more than coverage.
- For Chinese, you get segmentation without stemming, and only with the extended build, so don't pin the standard build.
- For RTL, Pagefind has UI translations for Arabic and Hebrew. Test the Pagefind UI layout under `dir="rtl"` yourself. I haven't verified how well it renders.

## Where your requirements conflict

- "One config entry" for a new language is not achievable with Astro alone. `locales` is one entry, and `fallback` is a second one. Derive both from a single `languages.ts` file that `astro.config` imports, which makes it one entry in practice.
- "Pages work without JavaScript" and "browser-language detection" cannot both be fully automatic in a static build. That is why I recommend a suggestion banner.
- Adding Chinese and RTL later is mostly a CSS and fonts task. Use logical properties (`margin-inline-start`, etc.) from day one, and it will cost far less later.
