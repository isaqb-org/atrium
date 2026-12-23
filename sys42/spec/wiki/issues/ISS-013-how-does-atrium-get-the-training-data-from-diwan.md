---
id: ISS-013
type: issue
title: How does atrium get the training data from DIWAN?
status: open
created: 2026-12-16
updated: 2026-12-23
sources: ["[[SRC-026-diwan-and-atrium-content-repository]]", "[[SRC-035-context-systems]]", "[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]"]
related: ["[[DT-026-diwan]]", "[[DT-020-training-date]]", "[[DT-028-training-finder]]", "[[DT-030-provider-page]]", "[[EIF-003-diwan]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[ISS-037-how-do-the-training-dates-move-from-atrium-to-diwan]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: null
---

# How does atrium get the training data from DIWAN?

**What's unresolved.** atrium shows the [[DT-020-training-date|training dates]] that providers maintain in [[DT-026-diwan|DIWAN]]. The interface that brings them to atrium is not defined.

**Affects.** [[DT-028-training-finder|training finder]], [[DT-030-provider-page|provider page]], [[DT-026-diwan|DIWAN]]

**Context / evidence.** [[SRC-026-diwan-and-atrium-content-repository|SRC-026]] names a possible consequence for DIWAN: push its training data to a Forgejo repository after every change. Only the DIWAN team can answer this. To be clarified later. [[RDM-001-first-production-release-of-isaqb-org|RDM-001]] adds an interim app of atrium for training dates until DIWAN is live. Its interface to DIWAN is open too ([atrium#52](https://github.com/isaqb-org/atrium/issues/52)). GitHub: [isaqb-org/atrium issue](https://github.com/isaqb-org/atrium/issues/28).

**Options.**
1. DIWAN pushes the training data to a Forgejo repository after every change. atrium's build pipeline can react to it.
2. Another interface, to be proposed with the DIWAN team.

**Resolution.** —
