---
id: FR-006
type: functional-requirement
title: "Find a page by an alias"
aliases: ["Find a term by synonym"]
status: draft
created: 2026-11-25
updated: 2026-12-31
sources: ["[[SRC-016-find-by-synonym]]", "[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-065-search-aliases-other-words-visitors-use]]"]
related: ["[[DT-054-search-alias]]", "[[FR-067-keep-the-search-aliases-correct]]", "[[FR-004-rank-and-group-results]]", "[[FR-005-tolerate-typos-and-spellings]]", "[[DT-016-training-provider]]", "[[DT-017-trainer]]"]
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

# Find a page by an alias

## Story

As a **visitor** I want **to find a page by my own words, in English or German**, so that **I need not know what iSAQB calls it**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a page has a [[DT-054-search-alias|search alias]] ("Schulungsfirma" for the training providers) **when** I search for the alias **then** the page is among the first 3 results.
- **Given** the alias belongs to the other language **when** I search for it **then** I find the same page, and it opens in my current site language. Aliases of my language rank above those of the other one.
- **Given** a result was found by an alias **then** it names the alias ("also: Schulungsfirma"), so that I understand why it is there.
- **Given** a word is only related to a page ("Trainer" for the training providers) **when** I search for it **then** the page comes after all other hits of its group and is marked as related.
- **Given** an alias with a typo, or only its beginning **then** the same rules apply as for titles ([[FR-005-tolerate-typos-and-spellings|FR-005]], [[FR-002-show-results-while-typing|FR-002]]).

[[FR-004-rank-and-group-results|FR-004]] sets the order of titles and aliases.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.
