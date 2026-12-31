---
id: CON-007
type: constraint
title: atrium is made of open-source software only
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-061-open-source-only]]"]
related: ["[[GOAL-007-openness-of-code-and-architecture]]", "[[GOAL-008-low-cost-of-ownership]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]", "[[DT-039-site-repository]]", "[[EIF-006-visitor-statistics-service]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]"]
tags: [constraint]
category: technical
---

# atrium is made of open-source software only

**Constraint.** The software atrium is made of is open source: libraries, frameworks, build tools and fonts. It causes no licence costs. atrium's complete source code must be publishable.

**Rationale / origin.** Lower cost and no dependency on single vendors ([[GOAL-008-low-cost-of-ownership|GOAL-008]]). It also fits the claim to be an example of good architecture ([[GOAL-007-openness-of-code-and-architecture|GOAL-007]]).

**Impact.**
- Rules out commercially licensed software and fonts.
- Source code, content and configuration in the repositories hold no secrets. The [[DT-039-site-repository|site repository]] is not public ([[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]]), but could be opened at any time.
- Does not cover services used in production, such as hosting ([[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner|CON-004]]) or the [[EIF-006-visitor-statistics-service|visitor statistics service]]. They may cost money ([[SRC-061-open-source-only#Decisions in the opening round|SRC-061]]).
