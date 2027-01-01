---
id: ISS-020
type: issue
title: How do editors notice outdated translations?
status: resolved
created: 2026-12-16
updated: 2027-01-01
sources: ["[[SRC-075-internationalisation-i18n]]"]
related: ["[[GOAL-005-multilingual-platform]]", "[[STK-007-editorial-team]]", "[[DT-033-content-contributor]]", "[[FR-080-list-the-outdated-translations]]", "[[FR-037-show-the-results-of-the-automated-checks]]"]
tags: [issue]
severity: minor
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: 2027-01-01
---

# How do editors notice outdated translations?

**What's unresolved.** When the English text changes, its translations stay as they are. Nothing tells the editors which ones are behind.

**Affects.** [[GOAL-005-multilingual-platform|multilingual platform]], the [[STK-007-editorial-team|editorial team]] and [[DT-033-content-contributor|content contributors]]

**Context / evidence.** The fallback covers missing translations only. None of the four research answers solves this. Research: [Astro i18n summary](https://github.com/isaqb-org/atrium/blob/cf8472589798774373c48545f0b597d3d5a7ee36/atrium-sandbox/astro-framework/astro-i18n-summary.md), under team discussion in the sandbox, not captured yet.

**Options.**
1. Each translation records the English version it is based on, and the build lists those that are behind (recommended by the agent). Editors must update the record with each translation.
2. Editors check by hand, for example once a quarter. No technical work, but easy to forget.
3. No check. Visitors may read outdated text without knowing it.

**Resolution.** Option 1: each translation records its English version, and the build lists those that are behind, on the page "Site Metrics" ([[SRC-075-internationalisation-i18n#Closing round|SRC-075, Q6]]). See [[FR-080-list-the-outdated-translations|FR-080]].
