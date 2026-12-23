---
id: ISS-028
type: issue
title: How long do the old addresses redirect?
status: open
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]"]
related: ["[[RDM-001-first-production-release-of-isaqb-org]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[FR-022-keep-today-s-download-links-working]]", "[[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: null
---

# How long do the old addresses redirect?

**What's unresolved.** The old addresses shall redirect for a grace period. Its length is not set. [[FR-031-keep-today-s-page-addresses-urls-working|FR-031]] and [[FR-022-keep-today-s-download-links-working|FR-022]] demand permanent redirects (301) and name no end. The [[STK-009-is-wg|Infrastructure Working Group]], the [[STK-012-product-owner|product owners]] and the CTO decide it together.

**Affects.** [[FR-031-keep-today-s-page-addresses-urls-working|FR-031]], [[FR-022-keep-today-s-download-links-working|FR-022]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]]

**Context / evidence.** The names of today's addresses are inconsistent. The old addresses are still being collected. GitHub: [isaqb-org/atrium issue 16](https://github.com/isaqb-org/atrium/issues/16), [isaqb-org/atrium issue 48](https://github.com/isaqb-org/atrium/issues/48).

**Options.**
1. No end: the redirects stay as long as the site runs (recommended by the agent). They cost little, and printed material and links on other sites never break.
2. A fixed period, for example two years. The list can then be deleted, but remaining old links end at "page not found".

**Resolution.** —
