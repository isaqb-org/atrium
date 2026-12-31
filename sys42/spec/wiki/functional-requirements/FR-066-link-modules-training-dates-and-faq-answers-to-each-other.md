---
id: FR-066
type: functional-requirement
title: Link modules, training dates and FAQ answers to each other
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-064-information-architecture-of-isaqb-org]]"]
related: ["[[CC-001-information-architecture]]", "[[DT-032-module-page]]", "[[DT-043-faq-entry]]", "[[DT-028-training-finder]]", "[[FR-023-answer-frequent-questions-on-pages-of-their-own]]", "[[FR-054-share-the-search-as-a-link]]"]
tags: [functional-requirement, navigation]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: display
order:
goal: ["[[GOAL-004-clear-path-to-certification]]", "[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Link modules, training dates and FAQ answers to each other

## Story

As a [[STK-004-certification-prospect|certification prospect]] I want **links from a page to what belongs to it**, so that **I get from a question or a module to the next step without going back to the menu**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a [[DT-032-module-page|module page]] **then** it links to the next [[DT-020-training-date|training dates]] for this module, as a preset [[DT-028-training-finder|training finder]] ([[FR-054-share-the-search-as-a-link|FR-054]]).
- **Given** an [[DT-043-faq-entry|FAQ entry]] **then** its answer links to one page on its topic.
- **Given** a page on a topic with FAQ entries **then** it lists the two or three entries about it.

The first release does not wait for this ([[SRC-064-information-architecture-of-isaqb-org#Closing round|SRC-064, Q3]]). Source: [atrium#113](https://github.com/isaqb-org/atrium/issues/113).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
