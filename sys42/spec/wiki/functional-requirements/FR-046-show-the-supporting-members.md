---
id: FR-046
type: functional-requirement
title: Show the supporting members
status: draft
created: 2026-12-24
updated: 2026-12-24
sources: ["[[SRC-044-members-page]]"]
related: ["[[DT-004-member]]", "[[DT-016-training-provider]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[FR-042-show-the-public-members-page]]", "[[ISS-007-english-labels-of-member-types]]"]
tags: [functional-requirement, member-profile]
stereotype: agile
level: story
parent: ["[[FR-041-members-page-and-member-self-service]]"]
building-blocks: []
priority: Should
lane: display
order:
goal: ["[[GOAL-001-atrium-vision]]"]
delivery:
delivery-checked:
---

# Show the supporting members

## Story

As a **supporting [[STK-003-member|member]]** I want **my company to appear with its logo on the members page**, so that **our support of iSAQB is visible**, as isaqb.org promises.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the members page **then** a section of its own shows every company that is a supporting member, with logo, name and a link to its website ([[SRC-044-members-page#Decisions in the opening round|SRC-044]]).
- **Given** the section **then** all companies are shown alike: same area, same design.
- **Given** a company that is also a [[DT-016-training-provider|training provider]] **then** nothing on the page suggests that its membership is an accreditation.
- **Given** logo and link **then** the iSAQB office maintains them ([[SRC-044-members-page#Closing round|SRC-044, Q6]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
