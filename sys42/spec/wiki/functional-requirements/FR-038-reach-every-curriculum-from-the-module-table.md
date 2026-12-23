---
id: FR-038
type: functional-requirement
title: Reach every curriculum from the module table
status: draft
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-042-re-organize-curricula-downloads]]"]
related: ["[[FR-009-offer-a-page-per-curriculum-version]]", "[[FR-021-offer-a-downloads-page-for-documents]]", "[[DT-032-module-page]]", "[[DT-035-curriculum-page]]", "[[EIF-001-public-isaqb-org]]"]
tags: [functional-requirement, downloads]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: display
order:
goal: ["[[GOAL-004-clear-path-to-certification]]"]
delivery:
delivery-checked:
---

# Reach every curriculum from the module table

## Story

As a [[STK-002-trainer|trainer]] I want **a link to each module's curriculum in the table of Advanced Level modules**, so that **I open the curriculum I need without searching a long list of downloads**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the table of modules on the Advanced Level page **then** each row links to the [[DT-032-module-page|module page]] and to the [[DT-035-curriculum-page|curriculum page]] of the module's current [[DT-012-curriculum|curriculum]] ([[SRC-042-re-organize-curricula-downloads#Decisions in the opening round|SRC-042]]).
- **Given** a module whose curriculum page does not exist yet **then** its row links to the curriculum's files on [[EIF-001-public-isaqb-org|public.isaqb.org]], in each published language ([[SRC-042-re-organize-curricula-downloads#Closing round|SRC-042, Q2]]).
- **Given** the Advanced Level page **then** it links the exam rules and the sample exam task where its text mentions them, and has no list of downloads.
- **Given** any other overview page, such as those on certifications, exams, the association or the community **then** it has no list of curricula.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
