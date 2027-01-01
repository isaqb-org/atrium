---
id: ISS-021
type: issue
title: Simplified or Traditional Chinese?
status: wontfix
created: 2026-12-16
updated: 2027-01-01
sources: ["[[SRC-075-internationalisation-i18n]]"]
related: ["[[GOAL-005-multilingual-platform]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]"]
tags: [issue]
severity: minor
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: 2027-01-01
---

# Simplified or Traditional Chinese?

**What's unresolved.** Chinese is a candidate language without a date. Whether atrium would offer Simplified, Traditional or both is open.

**Affects.** [[GOAL-005-multilingual-platform|multilingual platform]], the language code and the address prefix for Chinese

**Context / evidence.** The script decides the language code (`zh-Hans` or `zh-Hant`), the prefix and the fonts. The question can wait until Chinese gets a date. Research: [Astro i18n summary](https://github.com/isaqb-org/atrium/blob/cf8472589798774373c48545f0b597d3d5a7ee36/atrium-sandbox/astro-framework/astro-i18n-summary.md), under team discussion in the sandbox, not captured yet.

**Options.**
1. Simplified (`/zh-hans/`), mainly for mainland China and Singapore.
2. Traditional (`/zh-hant/`), mainly for Taiwan and Hong Kong.
3. Both. Two sets of translations to maintain.

**Resolution.** Chinese is not planned, so the question is dropped ([[SRC-075-internationalisation-i18n#Closing round|SRC-075, Q7]]). It can be reopened if Chinese gets a date.
