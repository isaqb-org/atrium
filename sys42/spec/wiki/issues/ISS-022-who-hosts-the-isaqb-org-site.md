---
id: ISS-022
type: issue
title: Who hosts the isaqb.org site?
status: open
created: 2026-12-16
updated: 2026-12-16
sources: []
related: ["[[GOAL-008-low-cost-of-ownership]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[STK-008-operator]]", "[[STK-009-is-wg]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: agent
owner: "[[STK-013-technical-owner]]"
resolved: null
---

# Who hosts the isaqb.org site?

**What's unresolved.** [[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]] settles where the site repository lives. Where the built site is served from is not decided.

**Affects.** [[GOAL-008-low-cost-of-ownership|low cost of ownership]], [[STK-008-operator|operator]], and the redirects ([[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement|ISS-017]])

**Context / evidence.** The host must answer with real permanent redirects (301), because a plain static Astro build only produces HTML refresh pages. The host also decides the format of the redirect file. Research: [[astro-i18n-summary]] in the inbox, not captured yet.

**Options.**
1. iSAQB's own infrastructure, run by the [[STK-009-is-wg|Infrastructure Working Group]]. Full control over redirects, more operational work.
2. A hosting service for static sites. Less operational work, but one more external provider and possibly a fee.

**Resolution.** —
