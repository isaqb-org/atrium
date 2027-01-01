---
id: FR-070
type: functional-requirement
title: Show the list of academic partners
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-069-partners-page]]"]
related: ["[[STK-014-academic-partner]]", "[[FR-069-show-both-kinds-of-partner-on-one-page]]", "[[FR-071-show-the-public-academic-partner-page]]", "[[CON-008-atrium-favours-no-provider-trainer-or-certification-body]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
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

# Show the list of academic partners

## Story

As a **student or [[STK-004-certification-prospect|certification prospect]]** I want **all [[STK-014-academic-partner|academic partners]] in one list**, so that **I can see which universities work with iSAQB**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the list **then** it shows every academic partner, in purely alphabetical order. The random order of [[GOAL-009-fairness-towards-providers-and-trainers|GOAL-009]] does not apply to it.
- **Given** the list **then** no partner is featured ([[CON-008-atrium-favours-no-provider-trainer-or-certification-body|CON-008]]).
- **Given** a partner in the list **then** it links to its page ([[FR-071-show-the-public-academic-partner-page|FR-071]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
