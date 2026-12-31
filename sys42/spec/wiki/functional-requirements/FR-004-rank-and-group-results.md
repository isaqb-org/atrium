---
id: FR-004
type: functional-requirement
title: "Rank and group results"
status: draft
created: 2026-11-25
updated: 2026-12-31
sources: ["[[SRC-014-categorised-results]]", "[[SRC-045-one-vocabulary-for-the-names-on-the-site]]", "[[SRC-056-easter-egg-in-the-site-search-the-game-credit-crunch]]", "[[SRC-064-information-architecture-of-isaqb-org]]", "[[SRC-065-search-aliases-other-words-visitors-use]]"]
related: ["[[DT-034-content-tag]]", "[[DT-020-training-date]]", "[[DT-028-training-finder]]", "[[FR-005-tolerate-typos-and-spellings]]", "[[DT-047-site-vocabulary]]", "[[FR-047-use-one-name-for-each-part-of-the-site]]", "[[DT-048-glossary]]", "[[FR-050-look-up-a-glossary-term-on-a-page-of-its-own]]", "[[FR-059-find-a-small-game-in-the-search]]", "[[DT-054-search-alias]]", "[[FR-006-find-a-page-by-an-alias]]"]
tags: [functional-requirement, site-search]
stereotype: agile
level: story
parent: ["[[FR-001-site-search]]"]
building-blocks: []
priority: Must
lane: backbone
order: 4
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Rank and group results

## Story

As a **visitor** I want **the best results on top and grouped by kind**, so that **I see at a glance whether I found a module, a curriculum, a training date, an article or something else**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** results of several [[DT-034-content-tag|content tags]] **when** the popup or the results page shows them **then** each page appears once, grouped by its main tag, and each group shows the name of its tag from the [[DT-047-site-vocabulary|site vocabulary]] and its hit count.
- **Given** a query hits titles, headings and body text **then** title hits come before heading hits and these before body text, and exact hits before fuzzy ones, within each group.
- **Given** a query is exactly a [[DT-054-search-alias|search alias]] **then** its page comes after titles that begin with the query, and before titles that contain it elsewhere: "Zertifikat" leads to the certifications before "Ihr Weg zum Zertifikat" ([[SRC-065-search-aliases-other-words-visitors-use#Decisions in the opening round|SRC-065]]).
- **Given** a query that is a module code, such as DDD **then** its module page comes first.
- **Given** several groups **then** they appear in this order: modules, pages, training dates, events, FAQ answers, glossary, training providers, academic partners, certification bodies, blog articles, news items ([[SRC-064-information-architecture-of-isaqb-org#Closing round|SRC-064, Q1]]).
- **Given** a query matches terms of the [[DT-048-glossary|glossary]] **then** the popup and the results page show them in a group of their own, "Glossary", never mixed with other results. The popup always shows this group, however many other groups have hits.
- **Given** a query for the [[FR-059-find-a-small-game-in-the-search|game in the search]] **then** its section stands above all groups. It has no content tag and no hit count.
- **Given** the results page has several groups **then** links at the top name every group with its hit count and lead to it.
- **Given** the fixed query list of the site search **then** the expected result is in first place in at least 80 % of the cases.
- **Given** a tag has no results **then** its group is not shown.
- **Given** a query matches [[DT-020-training-date|training dates]] **then** the group "Training date" shows only the next 3 matching dates and the link "Show all in the training finder". The link opens the [[DT-028-training-finder|training finder]] with filters preset where the query names a module, city or language ("Foundation Berlin").
- **Given** the results page **then** the group "Training date" shows the same 3 dates and link, not the complete list: the training finder stays the one place for all dates, their filters and their order.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> The tags are defined in [[DT-034-content-tag|content tag]].

## History

> Group of its own for glossary terms added by the human, 2026-12-31. The links to the groups were proposed by the agent.
