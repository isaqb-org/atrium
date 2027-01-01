---
id: FR-071
type: functional-requirement
title: Show the public academic partner page
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-069-partners-page]]"]
related: ["[[STK-014-academic-partner]]", "[[FR-070-show-the-list-of-academic-partners]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-015-show-the-public-provider-page]]", "[[DT-053-organisation-profile-app]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, academic-partner-profile]
stereotype: agile
level: story
parent: ["[[FR-024-academic-partner-profile-maintenance]]"]
building-blocks: []
priority: Must
lane: display
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Show the public academic partner page

## Story

As a **student or [[STK-004-certification-prospect|certification prospect]]** I want **a page for every [[STK-014-academic-partner|academic partner]]**, so that **I can see what the university teaches and get to its website**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** an academic partner **then** atrium shows a page for it, with or without self-service.
- **Given** the page **then** it shows the profile that the partner maintains in the [[DT-053-organisation-profile-app|organisation profile app]] ([[FR-025-edit-the-own-academic-partner-profile|FR-025]]). A field without a value is left out.
- **Given** the page **then** it states that it is not the partner's official website, and links to that website ([[SRC-069-partners-page#Closing round|SRC-069, Q2]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
