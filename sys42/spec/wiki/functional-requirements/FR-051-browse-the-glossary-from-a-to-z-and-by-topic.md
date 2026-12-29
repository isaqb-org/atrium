---
id: FR-051
type: functional-requirement
title: Browse the glossary from A to Z and by topic
status: draft
created: 2026-12-28
updated: 2026-12-28
sources: ["[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]"]
related: ["[[DT-048-glossary]]", "[[FR-049-glossary-of-software-architecture-terms-on-the-site]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[BB-001-glossary]]", "[[DT-049-glossary-topic]]", "[[EIF-001-public-isaqb-org]]", "[[FR-050-look-up-a-glossary-term-on-a-page-of-its-own]]"]
tags: [functional-requirement, glossary]
stereotype: agile
level: story
parent: ["[[FR-049-glossary-of-software-architecture-terms-on-the-site]]"]
building-blocks: ["[[BB-001-glossary]]"]
priority: Should
lane: display
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Browse the glossary from A to Z and by topic

## Story

As a **visitor** I want **a list of all terms from A to Z that I can narrow to a topic**, so that **I find a term whose exact name I do not know, and see what the glossary covers**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the entry page `/<lang>/glossary/` **then** it lists every term and reference of the [[DT-048-glossary|glossary]] from A to Z as links to their pages ([[FR-050-look-up-a-glossary-term-on-a-page-of-its-own|FR-050]]), with jump links to the letters.
- **Given** a chosen [[DT-049-glossary-topic|glossary topic]] **then** the list shows only the terms of that topic, and says how many of all terms these are.
- **Given** JavaScript switched off **then** the page shows the complete list ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).
- **Given** the entry page **then** it links the PDF of the glossary on [[EIF-001-public-isaqb-org|public.isaqb.org]].

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
