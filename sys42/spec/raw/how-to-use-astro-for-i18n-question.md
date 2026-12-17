Research question: what is the recommended practice for language-specific URLs
and internationalisation (i18n) in the Astro framework?

Context
- We relaunch www.isaqb.org, today a WordPress site, as a static site built
  with Astro. Templates and content files live in a git repository.
- Languages: English and German at launch, then Spanish and French. Italian,
  Dutch and Chinese may follow. 
- Today's German pages sit under /de/.

Requirements
1. Adding a language takes only the translations plus one entry in a list of
   languages: no change to code, templates or layout, and at most 1 person-day
   of technical work.
2. A missing translation falls back to English, with a visible note. This also
   applies to single fields, such as an optional description in a data record.
3. A language switcher on every page keeps the visitor on the same page in the
   other language.
4. Existing URLs keep working or redirect with a 301.
5. Pages are readable without JavaScript.
6. The site search only covers the current language, including fallback text.

Questions
a. URL scheme: should the default language (English) have no prefix
   (/page, /de/page), or should every language have one (/en/page)? What does
   Astro recommend, and what are the trade-offs for a site with existing URLs?
   Check how today's isaqb.org structures its English and German addresses.
b. Should slugs be translated (/de/schulungen instead of /de/trainings)? How is
   that done in Astro, and how are the versions of one page linked?
c. What does Astro's built-in i18n routing cover in the current stable version
   (configuration, fallback, redirect versus rewrite, helper functions), and
   where do we need our own code or a library? Which libraries are maintained?
d. How should translated content be organised (content collections: one folder
   per language, or one file with several languages)? How is field-level
   fallback done?
e. Default language on first visit: is redirecting by browser language
   recommended for a static site, or not?
f. SEO: hreflang, canonical URLs and sitemap for fallback pages.

Answer
- A recommendation for a to f, each with its reason, its main drawback and
  links to the sources (official Astro documentation first, with the Astro
  version it applies to).
- Say which statements you verified and which you infer.
- At most two pages.
