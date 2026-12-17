---
id: ISS-022
type: issue
title: Who hosts the isaqb.org site?
status: resolved
created: 2026-12-16
updated: 2026-12-17
sources: ["[[SRC-028-contact-page]]"]
related: ["[[GOAL-008-low-cost-of-ownership]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[STK-008-operator]]", "[[STK-009-is-wg]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: agent
owner: "[[STK-013-technical-owner]]"
resolved: 2026-12-16
---

# Who hosts the isaqb.org site?

**What's unresolved.** [[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]] settles where the site repository lives. Where the built site is served from is not decided.

**Affects.** [[GOAL-008-low-cost-of-ownership|low cost of ownership]], [[STK-008-operator|operator]], and the redirects ([[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement|ISS-017]])

**Context / evidence.** The host must answer with real permanent redirects (301), because a plain static Astro build only produces HTML refresh pages. The host also decides the format of the redirect file. Research: [Astro i18n summary](https://github.com/isaqb-org/atrium/blob/cf8472589798774373c48545f0b597d3d5a7ee36/atrium-sandbox/astro-framework/astro-i18n-summary.md), under team discussion in the sandbox, not captured yet.

**Options.**
1. iSAQB's own infrastructure, run by the [[STK-009-is-wg|Infrastructure Working Group]]. Full control over redirects, more operational work.
2. A hosting service for static sites. Less operational work, but one more external provider and possibly a fee.

**Resolution.** Option 1: iSAQB's own infrastructure at Hetzner provides the web server, routing, backup, monitoring and updates ([[SRC-028-contact-page#Decisions in the opening round|SRC-028]]). See [[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner|CON-004]].
