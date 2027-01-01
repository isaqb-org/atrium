---
id: FR-075
type: functional-requirement
title: Show all SAG editions on one page
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-072-event-history]]"]
related: ["[[DT-056-software-architecture-gathering]]", "[[DT-055-event]]", "[[FR-073-show-upcoming-and-past-events]]", "[[STK-007-editorial-team]]", "[[FR-074-show-a-page-for-each-past-sag-edition]]"]
tags: [functional-requirement, events]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: display
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Show all SAG editions on one page

## Story

As a **visitor** I want **all editions of the [[DT-056-software-architecture-gathering|Software Architecture Gathering]] on one page**, so that **I see how the conference has developed and find the next one**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the overview page **then** it lists every edition that has a page ([[FR-074-show-a-page-for-each-past-sag-edition|FR-074]]), newest first, and links to it.
- **Given** a current or coming edition **then** the overview page links to the SAG website.
- **Given** a new edition page is published **then** it appears in the list without anyone editing the overview page.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
