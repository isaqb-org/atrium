---
id: FR-021
type: functional-requirement
title: Offer a downloads page for documents
status: draft
created: 2026-12-16
updated: 2026-12-31
sources: ["[[SRC-031-curriculum-downloads]]", "[[SRC-042-re-organize-curricula-downloads]]", "[[SRC-064-information-architecture-of-isaqb-org]]"]
related: ["[[EIF-001-public-isaqb-org]]", "[[DT-012-curriculum]]", "[[DT-035-curriculum-page]]", "[[FR-009-offer-a-page-per-curriculum-version]]", "[[FR-022-keep-today-s-download-links-working]]", "[[STK-007-editorial-team]]", "[[DT-034-content-tag]]", "[[FR-038-reach-every-curriculum-from-the-module-table]]"]
tags: [functional-requirement, downloads]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: display
order: 6
goal: ["[[GOAL-004-clear-path-to-certification]]"]
delivery:
delivery-checked:
---

# Offer a downloads page for documents

## Story

As a **visitor** I want **iSAQB's documents on one page, each with its version and date**, so that **I find the current exam rules, bylaws or flyer without searching**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the downloads page **then** it lists iSAQB's documents other than [[DT-012-curriculum|curricula]], such as exam rules, bylaws, flyers and mock exams, grouped by topic.
- **Given** a document on the downloads page **then** it shows its version, its date and its languages.
- **Given** a document that lives on [[EIF-001-public-isaqb-org|public.isaqb.org]] **then** the downloads page links to it there, and atrium holds no copy.
- **Given** a curriculum **then** it is not on the downloads page. Its home is public.isaqb.org and its [[DT-035-curriculum-page|curriculum page]] ([[FR-009-offer-a-page-per-curriculum-version|FR-009]]).
- **Given** a file that atrium hosts itself **then** its name follows one scheme of topic, version and language, for example `bylaws-2024-de.pdf` ([[SRC-031-curriculum-downloads#Decisions in the opening round|SRC-031]]).
- **Given** the site search **then** the downloads page carries the main [[DT-034-content-tag|content tag]] "Page" and the further tag "Module" ([[SRC-031-curriculum-downloads#Closing round|SRC-031, Q3]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
