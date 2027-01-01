---
id: FR-043
type: functional-requirement
title: Filter the members by body and training
status: draft
created: 2026-12-24
updated: 2027-01-01
sources: ["[[SRC-044-members-page]]", "[[SRC-076-information-architecture-of-isaqb-org-version-1-1]]"]
related: ["[[DT-017-trainer]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[FR-042-show-the-public-members-page]]", "[[FR-044-edit-the-own-member-profile]]", "[[EIF-002-isaqb-ldap-directory]]"]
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

# Filter the members by body and training

## Story

As a **visitor or [[STK-003-member|member]]** I want **to filter the members page**, so that **I find the people of one working group or the trainers for one training**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** JavaScript is on **then** I can filter by iSAQB body, and by trainers for a level or module.
- **Given** JavaScript is on **then** I can also search the list by name, company or city ([[SRC-076-information-architecture-of-isaqb-org-version-1-1#Decisions in the opening round|SRC-076]]). What I type never appears in the address of the page.
- **Given** the filter for trainers **then** it finds only members who agreed to be shown as [[DT-017-trainer|trainer]] ([[SRC-044-members-page#Decisions in the opening round|SRC-044]]). The page says that it is not a complete list of trainers.
- **Given** a filter by body or training that is set **then** the address of the page contains it, so that other pages can link to it.
- **Given** the page on the working groups **then** it links each group to its members, as a preset filter.
- **Given** JavaScript is off **then** the full list shows, with no filters ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
