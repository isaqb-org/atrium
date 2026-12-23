---
id: ISS-031
type: issue
title: Which special addresses does isaqb.org need?
status: open
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]"]
related: ["[[RDM-001-first-production-release-of-isaqb-org]]", "[[CON-001-atrium-lives-under-the-isaqb-org-domain]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[FR-035-show-the-current-brand-guide-at-isaqb-org-brand]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: null
---

# Which special addresses does isaqb.org need?

**What's unresolved.** Some short addresses shall work independently of the language prefix: `/brand`, `/privacy`, `/terms` and `/.well-known/security.txt`. `/brand` is settled: it redirects to `/en/brand/` ([[FR-035-show-the-current-brand-guide-at-isaqb-org-brand|FR-035]]). What each of the other three shows, who provides the content, and whether there are more is open.

**Affects.** [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]], [[CON-001-atrium-lives-under-the-isaqb-org-domain|CON-001]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]]

**Context / evidence.** None of the four exists on today's www.isaqb.org. GitHub: [isaqb-org/atrium issue 59](https://github.com/isaqb-org/atrium/issues/59).

**Options.**
1. Each short address redirects to a page with a language prefix, and only `security.txt` is delivered directly (recommended by the agent). Fits [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]].
2. Each short address is a page of its own without a prefix. An exception to [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]].

**Resolution.** —
