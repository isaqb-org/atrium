---
id: FR-058
type: functional-requirement
title: Clear up dubious training dates
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-054-clear-up-dubious-training-dates]]", "[[SRC-055-email-from-the-board-on-the-training-finder]]"]
related: ["[[FR-057-check-training-dates-by-rules]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[STK-016-training-dates-admin]]", "[[STK-007-editorial-team]]", "[[DT-020-training-date]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[ISS-046-how-does-atrium-check-that-a-training-date-is-accredited]]"]
tags: [functional-requirement, training-dates]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: platform
order:
goal: ["[[GOAL-003-fast-training-date-search]]"]
delivery:
delivery-checked:
---

# Clear up dubious training dates

## Story

As a [[STK-016-training-dates-admin|training dates admin]] I want **to see all dubious [[DT-020-training-date|training dates]] of all providers**, so that **I can clear them up without searching the whole list by hand**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a published date breaks any rule of [[FR-057-check-training-dates-by-rules|FR-057]] **then** it counts as dubious, and I can filter the dates of all providers for it.
- **Given** a dubious date **then** I see which rule it breaks and, for R3 and R4, which other date is involved.
- **Given** I have looked at a warning and the dates are right **when** I mark it as checked **then** it no longer counts as dubious until one of the dates changes.
- **Given** a dubious date is wrong **then** I can correct or remove it on behalf of the provider.
- atrium never removes a published date on its own.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
