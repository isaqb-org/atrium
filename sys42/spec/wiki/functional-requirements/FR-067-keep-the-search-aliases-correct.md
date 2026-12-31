---
id: FR-067
type: functional-requirement
title: Keep the search aliases correct
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-065-search-aliases-other-words-visitors-use]]"]
related: ["[[DT-054-search-alias]]", "[[FR-006-find-a-page-by-an-alias]]", "[[STK-007-editorial-team]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[ISS-051-who-reviews-the-search-aliases-and-how-often]]"]
tags: [functional-requirement, site-search]
stereotype: agile
level: story
parent: ["[[FR-001-site-search]]"]
building-blocks: []
priority: Should
lane: backbone
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Keep the search aliases correct

## Story

As the **[[STK-007-editorial-team|editorial team]]** I want **the [[DT-054-search-alias|search aliases]] checked by the build and reviewed by people**, so that **every alias leads to the page visitors expect**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** an alias belongs to two pages, or is the name of another page **when** the site is built **then** the build stops and names both ([[SRC-065-search-aliases-other-words-visitors-use#Decisions in the opening round|SRC-065]]). If a second page fits too, it can carry the word as related.
- **Given** an alias repeats the name of its own page, or differs from it only by upper case, hyphen, space or umlaut **when** the site is built **then** the build stops and names it.
- **Given** the fixed list of typical queries ([[FR-001-site-search|FR-001]]) **then** it holds queries by alias in English and German, and every build runs them.
- **Given** the aliases are reviewed **then** the review rests on new and renamed pages, on questions to the office and the working groups, and on the list of typical queries. Search queries are never recorded, not even those without a hit.

An alias never favours a training provider ([[GOAL-009-fairness-towards-providers-and-trainers|GOAL-009]]). A provider's profile may carry only its own former names and abbreviations.

The rules are reviewed in [atrium#120](https://github.com/isaqb-org/atrium/issues/120), the entries in [isaqb.org-site#70](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/70).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> Who reviews the aliases, and how often: [[ISS-051-who-reviews-the-search-aliases-and-how-often|ISS-051]].
