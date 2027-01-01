---
id: FR-069
type: functional-requirement
title: Show both kinds of partner on one page
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-069-partners-page]]"]
related: ["[[STK-001-training-provider]]", "[[STK-014-academic-partner]]", "[[DT-016-training-provider]]", "[[CON-008-atrium-favours-no-provider-trainer-or-certification-body]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[CC-001-information-architecture]]", "[[FR-070-show-the-list-of-academic-partners]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[DT-014-certification-body]]", "[[FR-020-show-the-list-of-certification-bodies]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, fairness]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: display
order:
goal: ["[[GOAL-002-excellent-usability]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]"]
delivery:
delivery-checked:
---

# Show both kinds of partner on one page

## Story

As a **company or university that wants to work with iSAQB** I want **to see [[STK-001-training-provider|training providers]] and [[STK-014-academic-partner|academic partners]] side by side on one page**, so that **I know which kind of partnership fits and how to get it**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the header entry "Partners" **when** I open it **then** I get one page that shows both kinds side by side and with equal weight ([[CC-001-information-architecture|CC-001]]).
- **Given** each kind **then** the page says in one or two sentences what it is and how many there are.
- **Given** each kind **then** the page links to its full list, and to "Become a training provider" or "Become an academic partner".
- **Given** the page **then** a table compares the two kinds: who it is for, what you do, what you get, what it takes, next step ([[SRC-069-partners-page#Closing round|SRC-069, Q1]]).
- **Given** the page **then** one line points to the [[DT-014-certification-body|certification bodies]], because they examine and are neither kind of partner ([[SRC-069-partners-page#Closing round|SRC-069, Q1]]).
- **Given** the page **then** it shows no logos of partners: a few would feature them over all others ([[CON-008-atrium-favours-no-provider-trainer-or-certification-body|CON-008]], [[SRC-069-partners-page#Decisions in the opening round|SRC-069]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
