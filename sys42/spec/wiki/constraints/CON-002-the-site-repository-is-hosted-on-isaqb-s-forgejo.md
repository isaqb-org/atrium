---
id: CON-002
type: constraint
title: The site repository is hosted on iSAQB's Forgejo
status: draft
created: 2026-12-15
updated: 2026-12-17
sources: ["[[SRC-025-site-repository-on-forgejo]]", "[[SRC-033-content-on-forgejo]]"]
related: ["[[DT-039-site-repository]]", "[[STK-009-is-wg]]", "[[STK-013-technical-owner]]", "[[CON-001-atrium-lives-under-the-isaqb-org-domain]]", "[[GOAL-007-openness-of-code-and-architecture]]"]
tags: [constraint]
category: organizational
---

# The site repository is hosted on iSAQB's Forgejo

**Constraint.** The [[DT-039-site-repository|site repository]] is hosted on iSAQB's own Forgejo instance, forgejo.isaqb.org. Anyone with an account on forgejo.isaqb.org can read it; only the site maintainers can write to it. It is not readable by the general public. It lives in the `atrium` organization account, https://forgejo.isaqb.org/atrium/isaqb.org-site.

**Rationale / origin.** The site and its content stay on infrastructure iSAQB controls, not on a third-party platform. Proposed by the current CTO and the [[STK-009-is-wg|iSAQB Infrastructure Working Group]] ([[SRC-025-site-repository-on-forgejo|SRC-025]]).

**Impact.** Rules out GitHub, GitLab.com and other third-party hosting for the site repository. Builds and deployments of the site start from forgejo.isaqb.org. Does not apply to the atrium wiki, which stays public; the site repository is an exception to [[GOAL-007-openness-of-code-and-architecture|GOAL-007]] ([[SRC-025-site-repository-on-forgejo#Closing round|SRC-025, Q1]]). The organization account protects the site from depending on one person's account ([[SRC-025-site-repository-on-forgejo#Closing round|SRC-025, Q4]]).
