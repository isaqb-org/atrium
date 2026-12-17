---
id: ISS-015
type: issue
title: Does English get the address prefix /en/?
status: resolved
created: 2026-12-16
updated: 2026-12-17
sources: []
related: ["[[GOAL-005-multilingual-platform]]", "[[CON-001-atrium-lives-under-the-isaqb-org-domain]]", "[[DT-038-home-page]]", "[[GOAL-008-low-cost-of-ownership]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[STK-009-is-wg]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: "[[STK-012-product-owner]]"
owner: "[[STK-012-product-owner]]"
resolved: 2026-12-16
---

# Does English get the address prefix /en/?

**What's unresolved.** Every language except English gets a prefix in its addresses (`/de/about/`, `/es/about/`). Whether English also gets one (`/en/about/`) or stays at the root (`/about/`) is not decided. The product owners decide it together with the [[STK-009-is-wg|Infrastructure Working Group]].

**Affects.** [[GOAL-005-multilingual-platform|multilingual platform]], [[DT-038-home-page|home page]], every English address of www.isaqb.org, and the redirects the host must provide.

**Context / evidence.** Today English is at the root and German under `/de/`. Adding a language takes the same work in both options, and the content folders are the same. Changing the scheme after the relaunch would need a second round of redirects. Research and recommendation: [Astro i18n summary](https://github.com/isaqb-org/atrium/blob/cf8472589798774373c48545f0b597d3d5a7ee36/atrium-sandbox/astro-framework/astro-i18n-summary.md), under team discussion in the sandbox, not captured yet. Claude, Codex and agy recommend option 1, Perplexity option 2.

**Options.**
1. No prefix for English (recommended by the agent): all 425 English addresses in today's sitemaps can stay, and `/` stays the home page. English remains a special case: one Astro setting, and a check that no top-level English slug equals a language prefix.
2. `/en/` for English: all languages follow one pattern, and host rules such as statistics and error pages separate cleanly by language. Today's English addresses need permanent redirects, about 19 pattern rules. `/` redirects to `/en/` or becomes a language picker, so the definition of [[DT-038-home-page|home page]] changes.

**Resolution.** Option 2: English gets `/en/`, like every other language, and https://www.isaqb.org/ redirects to it. Regional variants such as `en-US` and `en-GB` are optional. The redirects for today's English addresses are accepted. See [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]].
