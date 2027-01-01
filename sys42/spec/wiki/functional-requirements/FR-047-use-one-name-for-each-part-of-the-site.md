---
id: FR-047
type: functional-requirement
title: Use one name for each part of the site
status: draft
created: 2026-12-28
updated: 2026-12-31
sources: ["[[SRC-045-one-vocabulary-for-the-names-on-the-site]]", "[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-065-site-search-without-training-dates-and-synonyms]]", "[[SRC-066-search-aliases-other-words-visitors-use]]"]
related: ["[[DT-047-site-vocabulary]]", "[[DT-034-content-tag]]", "[[DT-031-isaqb-terminology]]", "[[FR-004-rank-and-group-results]]", "[[FR-039-tag-articles-from-one-list]]", "[[DR-008-keep-addresses-in-english-in-every-language]]", "[[GOAL-005-multilingual-platform]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[DT-054-search-alias]]", "[[FR-068-find-a-page-by-an-alias]]"]
tags: [functional-requirement, navigation]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Use one name for each part of the site

## Story

As a **visitor** I want **each part of the site to have the same name wherever I meet it**, so that **I recognise where I am and where a link leads**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a part of the site **when** the menu, the footer, the breadcrumb or a group of the search results names it **then** the name comes from the [[DT-047-site-vocabulary|site vocabulary]].
- **Given** a page in the menu **when** its title differs from its name in the site vocabulary **then** the build stops and lists every such page.
- **Given** a page in the menu **then** it can have a longer title for search engines.
- **Given** a concept without a name in one of the site's languages **when** the site is built **then** the build stops and names the concept and the language.
- **Given** a name changes **then** the address of the page stays the same ([[DR-008-keep-addresses-in-english-in-every-language|DR-008]]).

A part of the site can have [[DT-054-search-alias|search aliases]] next to its name ([[FR-068-find-a-page-by-an-alias|FR-068]]). Only the search uses them.

Not in the site vocabulary: topic tags, which have a list of their own ([[FR-039-tag-articles-from-one-list|FR-039]]).

Source: [atrium#93](https://github.com/isaqb-org/atrium/issues/93).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
