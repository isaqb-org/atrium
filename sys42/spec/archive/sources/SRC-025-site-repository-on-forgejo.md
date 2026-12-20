---
id: SRC-025
type: source
title: Site repository on Forgejo
status: captured
created: 2026-12-15
updated: 2026-12-15
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/content-repository-on-forgejo.md"
captured: 2026-12-15
sha256: 3fec18b139d0e5b8a5d56b5b1158c2c5af0613b60da2af9474ab64abd7979d23
captured-pages: ["[[DT-039-site-repository]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[GOAL-007-openness-of-code-and-architecture]]", "[[GOAL-008-low-cost-of-ownership]]", "[[DT-033-content-contributor]]", "[[STK-009-is-wg]]", "[[STK-012-product-owner]]"]
---

# Site repository on Forgejo

Short note naming the Forgejo repository that holds the isaqb.org site, with the reasons for keeping it apart from the atrium wiki and on iSAQB's own infrastructure.

## Closing round
1. GOAL-007 asks for public source code, but the site repository is not public. Which gives way? → GOAL-007 is narrowed: the site repository is an exception; the atrium wiki stays public.
2. Who decided on Astro? → The atrium product owner, with the current CTO consulted.
3. Which requirements does the Astro decision rest on? → GOAL-008 (low cost of ownership) and GOAL-007 (open-source tools).
4. Does the repository stay under the personal account gstarke? → No: it moves to an iSAQB organization account before launch.
5. Who can read the site repository? → Anyone with an account on forgejo.isaqb.org; only the site maintainers can write.

## Decisions in the opening round
- The repository is called the "site repository", not "content repository": it holds the Astro templates, layout, required assets and content files.
- The site is built with Astro. Recorded as a decision record (DR-002) at the human's request, with Hugo and Jekyll as alternatives, not chosen for lack of know-how among atrium's stakeholders; Astro is also easy for AI agents to work with. A switch later would be cheap.
- Hosting on iSAQB's own Forgejo is binding, proposed by the current CTO and the iSAQB Infrastructure Working Group.
- The site repository is not readable by the general public; the atrium wiki with its requirements and decisions stays public.
