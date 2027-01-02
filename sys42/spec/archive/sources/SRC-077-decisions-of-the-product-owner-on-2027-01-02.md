---
id: SRC-077
type: source
title: Decisions of the product owner on 2027-01-02
status: captured
created: 2027-01-02
updated: 2027-01-02
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/decisions-of-the-product-owner-2027-01-02.md"
captured: 2027-01-02
sha256: bc0e14ec12b2204ccebbb77237edf42b409d8e69eba477765012fd40268924e5
captured-pages: ["[[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its]]", "[[FR-081-show-a-blog-post-that-exists-in-one-language-only]]", "[[CON-005-the-public-site-needs-no-consent-banner]]", "[[EIF-010-glossary-repository]]", "[[EIF-001-public-isaqb-org]]", "[[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo]]", "[[BB-001-glossary]]", "[[FR-050-look-up-a-glossary-term-on-a-page-of-its-own]]", "[[FR-077-show-untranslated-text-in-english-with-a-note]]", "[[ISS-018-what-happens-to-content-that-exists-only-in-german]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[FR-022-keep-today-s-download-links-working]]", "[[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh]]", "[[ISS-033-who-translates-content-that-is-missing-in-german]]", "[[ISS-054-does-the-check-of-con-005-read-every-built-page]]", "[[ISS-055-which-old-documents-come-over-to-the-new-site]]"]
---

# Decisions of the product owner on 2027-01-02

Note on three decisions of the product owner: blog posts in one language, visuals in glossary entries, and a list of the old addresses without a counterpart. One number in it is wrong: it counts twelve pictures on six English term pages. Six terms show one picture each, on their English and German pages.

## Closing round
1. Does the rule for posts in one language also hold for news items? → No, for blog posts only. A news item still needs an English version.
2. Do the rules of FR-077 for search engines and screen readers hold for a post in one language? → Yes, with the language of the post in place of English. A later translation replaces the text at the same address.
3. Which priority does FR-081 have? → Must.
4. Who decides which post gets a translation, and how does a page mark a translation made by a machine? → The product owner decides post by post. A note above the text says that a machine translated it and links to the original.
5. Does the check of CON-005 cover every built page? → open, see [[ISS-054-does-the-check-of-con-005-read-every-built-page]]
6. What happens to the 175 old documents that the new site does not hold? → open, see [[ISS-055-which-old-documents-come-over-to-the-new-site]]

## Decisions in the opening round
- The site serves the pictures of glossary definitions itself, and the export file of the glossary carries them. CON-005 keeps its rule that a page loads nothing from other domains. The privacy policy stays as it is: it says that www.isaqb.org uses no service provider outside the European Union, and GitHub Pages serves public.isaqb.org.
- A blog post that exists in one language only appears in the blog of every language. The list marks it with its language, and its page shows the original text with a note above it. This holds in both directions, so a post in German only also shows in German on a page of a third language.
