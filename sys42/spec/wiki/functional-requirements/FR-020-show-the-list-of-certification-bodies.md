---
id: FR-020
type: functional-requirement
title: Show the list of certification bodies
status: draft
created: 2026-12-16
updated: 2026-12-31
sources: ["[[SRC-030-list-of-certification-bodies]]", "[[SRC-062-provider-neutrality]]", "[[SRC-064-information-architecture-of-isaqb-org]]"]
related: ["[[DT-014-certification-body]]", "[[DT-040-certification-body-page]]", "[[DT-041-exam-type]]", "[[FR-018-show-the-public-certification-body-page]]", "[[FR-016-find-the-right-contact-for-a-concern]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[CON-008-atrium-favours-no-provider-trainer-or-certification-body]]"]
tags: [functional-requirement, certification-body]
stereotype: agile
level: story
parent: ["[[FR-017-certification-body-profiles]]"]
building-blocks: []
priority: Must
lane: display
order: 5
goal: ["[[GOAL-004-clear-path-to-certification]]"]
delivery:
delivery-checked:
---

# Show the list of certification bodies

## Story

As a [[STK-004-certification-prospect|certification prospect]] I want **all certification bodies in one table**, so that **I can see at a glance which bodies hold exams in my language, at my level and in the form I want**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the list of certification bodies **then** it is one table with one row per licensed [[DT-014-certification-body|certification body]]. The columns are name, countries, exam languages, CPSA levels and [[DT-041-exam-type|exam types]]. The name links to the body's [[DT-040-certification-body-page|certification body page]]. The table shows no logos ([[SRC-030-list-of-certification-bodies#Closing round|SRC-030, Q3]]).
- **Given** the table **then** the bodies are in alphabetical order, and none is emphasised ([[SRC-030-list-of-certification-bodies#Decisions in the opening round|SRC-030]]).
- **Given** JavaScript is on **then** filters by exam language, CPSA level and exam type narrow the table.
- **Given** JavaScript is off **then** the full table shows, with no filters ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).
- **Given** the certification path page **then** it links to the list.
- **Given** the site search **then** the list carries the main [[DT-034-content-tag|content tag]] "Page" ([[SRC-064-information-architecture-of-isaqb-org#Closing round|SRC-064, Q2]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
