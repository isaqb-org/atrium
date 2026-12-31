---
id: DT-020
type: domain-term
title: "training date"
status: draft
created: 2026-11-25
updated: 2026-12-31
sources: ["[[SRC-001-domain-terms]]", "[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]"]
related: ["[[DT-019-training]]", "[[DT-021-training-format]]", "[[DT-026-diwan]]", "[[DT-028-training-finder]]", "[[DT-017-trainer]]", "[[DT-030-provider-page]]", "[[ISS-002-training-format-and-diwan]]", "[[GOAL-003-fast-training-date-search]]", "[[FR-004-rank-and-group-results]]", "[[DT-034-content-tag]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[FR-053-find-an-accredited-training]]", "[[FR-055-add-a-training-date-to-the-calendar]]", "[[FR-057-check-training-dates-by-rules]]", "[[FR-058-clear-up-dubious-training-dates]]", "[[DT-051-cooperating-provider]]", "[[STK-016-training-dates-admin]]"]
tags: ["domain-term", "training-market"]
aliases: ["date", "session", "course date"]
translations: {de: "Termin"}
bounded-context: iSAQB
agreed: false
stereotype:
---

# training date

**Definition.** One scheduled run of a [[DT-019-training|training]], with date, [[DT-021-training-format|training format]], language, [[DT-017-trainer|trainers]] and booking link.

**In context.** [[DT-016-training-provider|Training providers]] maintain training dates in [[DT-026-diwan|DIWAN]], and until it goes live in atrium ([[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]]). atrium shows the released ones in the [[DT-028-training-finder|training finder]]. After its end date, a training date no longer appears there.

**Distinguish from.** [[DT-019-training|Training]]: the accredited course, which can have many training dates. The training is accredited, the training date is scheduled and booked.
