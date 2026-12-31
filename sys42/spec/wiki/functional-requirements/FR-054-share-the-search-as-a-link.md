---
id: FR-054
type: functional-requirement
title: Share the search as a link
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-050-share-the-search-as-a-link]]"]
related: ["[[DT-028-training-finder]]", "[[STK-007-editorial-team]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, training-finder]
stereotype: agile
level: story
parent: ["[[FR-053-find-an-accredited-training]]"]
building-blocks: []
priority: Should
lane: backbone
order:
goal: ["[[GOAL-003-fast-training-date-search]]"]
delivery:
delivery-checked:
---

# Share the search as a link

## Story

As a [[STK-004-certification-prospect|certification prospect]] I want **to pass on my filtered result list as a link**, so that **I can show it to my manager or colleagues and open it again later**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I have set filters **when** I look at the address bar **then** the URL holds every set filter as a readable parameter.
- **Given** someone opens such a URL **then** the same filters are set and visible, and the list shows the current dates for them.
- **Given** I change a filter **when** the list updates **then** the URL updates without a page reload.
- **Given** I changed filters **when** I use the browser's back button **then** I return to the previous filters.
- **Given** the URL holds an unknown value, for example a module that no longer exists, **then** atrium ignores that filter, reports it as unknown and applies the others.

Providers and the [[STK-007-editorial-team|editorial team]] can use such links to point to a preselection, for example "all Foundation trainings in Austria".

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
