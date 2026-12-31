---
id: FR-006
type: functional-requirement
title: "Find a term by synonym"
status: deprecated
created: 2026-11-25
updated: 2026-12-31
sources: ["[[SRC-016-find-by-synonym]]", "[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-065-site-search-without-training-dates-and-synonyms]]"]
related: ["[[DT-031-isaqb-terminology]]", "[[DT-036-site-search]]"]
tags: [functional-requirement, site-search]
stereotype: agile
level: story
parent: ["[[FR-001-site-search]]"]
building-blocks: []
priority: Should
lane: backbone
order: 6
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Find a term by synonym

> [!note] No longer required: the [[DT-036-site-search|site search]] finds an entry of the glossary by its name and its text. Other words for the parts of the site are search aliases ([atrium#120](https://github.com/isaqb-org/atrium/issues/120)).

## Story

As a **visitor** I want **to find a term by another name too**, so that **I need not know what iSAQB calls it**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the [[DT-031-isaqb-terminology|iSAQB terminology]] lists synonyms of a term ("provider" for training provider) **when** I search for a synonym **then** the term is among the first 3 results.

The synonyms are a column in the iSAQB terminology.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.
