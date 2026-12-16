---
id: ISS-021
type: issue
title: Simplified or Traditional Chinese?
status: open
created: 2026-12-16
updated: 2026-12-16
sources: []
related: ["[[GOAL-005-multilingual-platform]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]"]
tags: [issue]
severity: minor
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: null
---

# Simplified or Traditional Chinese?

**What's unresolved.** Chinese is a candidate language without a date. Whether atrium would offer Simplified, Traditional or both is open.

**Affects.** [[GOAL-005-multilingual-platform|multilingual platform]], the language code and the address prefix for Chinese

**Context / evidence.** The script decides the language code (`zh-Hans` or `zh-Hant`), the prefix and the fonts. The question can wait until Chinese gets a date. Research: [[astro-i18n-summary]] in the inbox, not captured yet.

**Options.**
1. Simplified (`/zh-hans/`), mainly for mainland China and Singapore.
2. Traditional (`/zh-hant/`), mainly for Taiwan and Hong Kong.
3. Both. Two sets of translations to maintain.

**Resolution.** —
