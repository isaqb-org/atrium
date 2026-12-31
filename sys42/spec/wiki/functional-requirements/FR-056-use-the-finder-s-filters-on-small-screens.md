---
id: FR-056
type: functional-requirement
title: Use the finder's filters on small screens
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-052-use-the-finder-s-filters-on-small-screens]]"]
related: ["[[DT-028-training-finder]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, training-finder]
stereotype: agile
level: story
parent: ["[[FR-053-find-an-accredited-training]]"]
building-blocks: []
priority: Must
lane: backbone
order:
goal: ["[[GOAL-003-fast-training-date-search]]"]
delivery:
delivery-checked:
---

# Use the finder's filters on small screens

## Story

As a [[STK-004-certification-prospect|certification prospect]] I want **to use the [[DT-028-training-finder|training finder]] on my phone as well as on a desktop**, so that **I can find a date on the go**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a screen narrower than 600 px **when** I open the finder **then** the filters are collapsed, and the hit count and the set filters stay visible.
- **Given** a reference smartphone **when** I carry out [[FR-053-find-an-accredited-training|FR-053]] **then** I succeed as often as on a desktop, measured in the usability test of [[GOAL-003-fast-training-date-search|GOAL-003]].

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
