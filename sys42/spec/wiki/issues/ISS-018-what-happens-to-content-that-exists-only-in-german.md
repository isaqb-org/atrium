---
id: ISS-018
type: issue
title: What happens to content that exists only in German?
status: resolved
created: 2026-12-16
updated: 2027-01-02
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-075-internationalisation-i18n]]", "[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[GOAL-005-multilingual-platform]]", "[[STK-007-editorial-team]]", "[[ISS-033-who-translates-content-that-is-missing-in-german]]", "[[FR-077-show-untranslated-text-in-english-with-a-note]]", "[[FR-081-show-a-blog-post-that-exists-in-one-language-only]]"]
tags: [issue]
severity: minor
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: 2027-01-01
---

# What happens to content that exists only in German?

**What's unresolved.** A missing translation falls back to English. Nothing says what happens when the English version itself is missing.

**Affects.** [[GOAL-005-multilingual-platform|multilingual platform]], the fallback for every language, and the work of the [[STK-007-editorial-team|editorial team]]

**Context / evidence.** Among today's pages, blog posts and news, one news item exists only in German (2026-12-16). In the content captured on 2026-12-22 no item exists only in German: that news item has an English counterpart ([[ISS-033-who-translates-content-that-is-missing-in-german|ISS-033]] lists what is missing in German). The former isaqb.org has ten blog posts in German only, which that content does not hold ([[SRC-077-decisions-of-the-product-owner-on-2027-01-02|SRC-077]]). Research: [Astro i18n summary](https://github.com/isaqb-org/atrium/blob/cf8472589798774373c48545f0b597d3d5a7ee36/atrium-sandbox/astro-framework/astro-i18n-summary.md), under team discussion in the sandbox, not captured yet.

**Options.**
1. Every page needs an English version (recommended by the agent). The fallback stays simple, but German-only news needs a translation first.
2. German-only content is allowed and shown only under `/de/`. The language switcher then has no target for the other languages.
3. German-only content is allowed and shown in German, with a note, in every other language.

**Resolution.** Option 1: every page written by iSAQB needs an English version ([[SRC-075-internationalisation-i18n#Closing round|SRC-075, Q3]]). See [[FR-077-show-untranslated-text-in-english-with-a-note|FR-077]]. Blog posts are the exception and follow option 3: a post may exist in one language only, and every other language shows it in that language with a note ([[SRC-077-decisions-of-the-product-owner-on-2027-01-02#Decisions in the opening round|SRC-077]], [[FR-081-show-a-blog-post-that-exists-in-one-language-only|FR-081]]).
