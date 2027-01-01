---
id: FR-007
type: functional-requirement
title: "Search all public content"
status: draft
created: 2026-11-25
updated: 2026-12-31
sources: ["[[SRC-017-search-all-public-content]]", "[[SRC-064-information-architecture-of-isaqb-org]]"]
related: ["[[DT-034-content-tag]]", "[[FR-073-show-upcoming-and-past-events]]", "[[FR-074-show-a-page-for-each-past-sag-edition]]"]
tags: [functional-requirement, site-search]
stereotype: agile
level: story
parent: ["[[FR-001-site-search]]"]
building-blocks: []
priority: Must
lane: backbone
order: 7
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Search all public content

## Story

As a **visitor** I want **one search over all public content**, so that **I need not know in which section something is**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** one page of each [[DT-034-content-tag|content tag]] **when** I search for its title **then** each one is found.
- **Given** a public page **then** the search also covers its headings and body text, and for special kinds: the code, name and competence areas of a module, the name, place and modules of a provider, academic partner or certification body, the definition of a glossary term, and the authors of an article.
- **Given** an event that has only a heading on the Events page **when** I search for it **then** it is found, and the result opens the page at that heading.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.
