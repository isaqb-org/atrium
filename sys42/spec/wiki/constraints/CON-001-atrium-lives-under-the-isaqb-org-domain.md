---
id: CON-001
type: constraint
title: atrium lives under the isaqb.org domain
status: draft
created: 2026-12-08
updated: 2026-12-28
sources: ["[[SRC-024-atrium-s-front-door-is-www-isaqb-org]]", "[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]"]
related: ["[[DT-027-atrium]]", "[[DT-038-home-page]]", "[[GOAL-001-atrium-vision]]", "[[STK-011-executive-board]]"]
tags: [constraint]
category: organizational
---

# atrium lives under the isaqb.org domain

**Constraint.** Every part of [[DT-027-atrium|atrium]] is served under the domain isaqb.org. **www.isaqb.org** is the canonical address, and its [[DT-038-home-page|home page]] is atrium's front door. Other parts of atrium get subdomains of isaqb.org (for example for the public site). The other iSAQB domains, isaqb.de and isaqb.com, redirect to www.isaqb.org.

**Rationale / origin.** isaqb.org is the address people already know, and it is unlikely to change. Imposed by the [[STK-011-executive-board|executive board]] ([[SRC-024-atrium-s-front-door-is-www-isaqb-org#Closing round|SRC-024, Q2]]).

**Impact.** Rules out a new or separate domain for atrium or for any of its parts. Any new part of atrium needs a subdomain of isaqb.org, or a path under www.isaqb.org.
