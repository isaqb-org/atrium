---
id: ISS-031
type: issue
title: Which special addresses does isaqb.org need?
status: open
created: 2026-12-23
updated: 2026-12-31
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-064-information-architecture-of-isaqb-org]]"]
related: ["[[RDM-001-first-production-release-of-isaqb-org]]", "[[CON-001-atrium-lives-under-the-isaqb-org-domain]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[FR-035-show-the-current-brand-guide-at-isaqb-org-brand]]", "[[FR-065-show-the-information-architecture-at-isaqb-org-ia]]", "[[FR-037-show-the-results-of-the-automated-checks]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: null
---

# Which special addresses does isaqb.org need?

**What's unresolved.** Some short addresses shall work independently of the language prefix: `/brand`, `/imprint`, `/privacy`, `/terms` and `/.well-known/security.txt`. `/brand` is settled: it redirects to `/en/brand/` ([[FR-035-show-the-current-brand-guide-at-isaqb-org-brand|FR-035]]). `/imprint` and `/privacy` are settled too: they redirect to `/en/imprint/` and `/en/privacy-policy/`. The German pages are at `/de/imprint/` and `/de/privacy-policy/`, and `/de/privacy` redirects to the latter. `/ia` and `/information-architecture` ([[FR-065-show-the-information-architecture-at-isaqb-org-ia|FR-065]]) and `/site-metrics` ([[FR-037-show-the-results-of-the-automated-checks|FR-037]]) are settled in the same way. What `/terms` and `security.txt` show, who provides their content, and whether there are more such addresses is open.

**Affects.** [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]], [[CON-001-atrium-lives-under-the-isaqb-org-domain|CON-001]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]]

**Context / evidence.** On today's www.isaqb.org only `/imprint` exists, as the English imprint. GitHub: [isaqb-org/atrium issue 59](https://github.com/isaqb-org/atrium/issues/59).

**Options.**
1. Each short address redirects to a page with a language prefix, and only `security.txt` is delivered directly (recommended by the agent). Fits [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]].
2. Each short address is a page of its own without a prefix. An exception to [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]].

**Resolution.** —
