---
id: ISS-016
type: issue
title: Are the addresses of translated pages in English or translated?
status: resolved
created: 2026-12-16
updated: 2026-12-22
sources: []
related: ["[[GOAL-005-multilingual-platform]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[ISS-015-does-english-get-the-address-prefix-en]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement]]", "[[DR-008-keep-addresses-in-english-in-every-language]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: 2026-12-22
---

# Are the addresses of translated pages in English or translated?

**What's unresolved.** [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]] settles the language prefix. Whether the rest of an address stays English in every language (`/de/about/`) or is translated (`/de/ueber-uns/`) is open.

**Affects.** [[GOAL-005-multilingual-platform|multilingual platform]], every address in a language other than English, and the redirects ([[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement|ISS-017]])

**Context / evidence.** Today's German addresses are partly translated: 173 of the 350 in the sitemaps match no English path (2026-12-16). 78 of them are tag, category, location and similar archive pages. The research answers disagree: Claude and Codex recommend translated, agy and Perplexity English. Research: [Astro i18n summary](https://github.com/isaqb-org/atrium/blob/cf8472589798774373c48545f0b597d3d5a7ee36/atrium-sandbox/astro-framework/astro-i18n-summary.md), under team discussion in the sandbox, not captured yet. GitHub: [isaqb-org/atrium issue](https://github.com/isaqb-org/atrium/issues/30).

**Options.**
1. English in every language (recommended by the agent, because the human ranks low maintenance above an easy migration). The file name is the address and links the language versions. 173 German addresses need a redirect.
2. Translated per page. Today's German addresses can stay. Every page in every language needs a chosen address, and a translation added later can change it, which needs a redirect.

**Resolution.** Option 1: addresses are English in every language. The redirects for the 173 German addresses are accepted. See [[DR-008-keep-addresses-in-english-in-every-language|DR-008]].
