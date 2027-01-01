---
id: ISS-019
type: issue
title: When does a page count as not translated?
status: resolved
created: 2026-12-16
updated: 2027-01-01
sources: ["[[SRC-075-internationalisation-i18n]]"]
related: ["[[GOAL-005-multilingual-platform]]", "[[FR-015-show-the-public-provider-page]]", "[[FR-001-site-search]]", "[[FR-077-show-untranslated-text-in-english-with-a-note]]"]
tags: [issue]
severity: minor
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: 2027-01-01
---

# When does a page count as not translated?

**What's unresolved.** A page can be translated in part: on a Spanish provider page, the labels are Spanish while the description falls back to English. Whether such a page counts as translated is not defined.

**Affects.** [[FR-015-show-the-public-provider-page|FR-015]], the visible note on fallback text, and how search engines see the page: an untranslated page points to the English one and is left out of the sitemap

**Context / evidence.** Search engines treat language versions as duplicates when the main content is not translated. Research: [Astro i18n summary](https://github.com/isaqb-org/atrium/blob/cf8472589798774373c48545f0b597d3d5a7ee36/atrium-sandbox/astro-framework/astro-i18n-summary.md), under team discussion in the sandbox, not captured yet.

**Options.**
1. Name one main field per page type. If it falls back, the page counts as not translated (recommended by the agent). Simple to check automatically.
2. A page counts as translated only if no field falls back. Strict: one missing optional field hides the page from search engines in that language.
3. A page counts as translated as soon as one field is translated. Pages with mostly English text then appear as translations.

**Resolution.** Option 1: one main field per page type decides ([[SRC-075-internationalisation-i18n#Closing round|SRC-075, Q5]]). See [[FR-077-show-untranslated-text-in-english-with-a-note|FR-077]].
