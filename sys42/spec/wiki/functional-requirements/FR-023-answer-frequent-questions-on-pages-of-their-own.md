---
id: FR-023
type: functional-requirement
title: Answer frequent questions on pages of their own
status: draft
created: 2026-12-16
updated: 2027-01-01
sources: ["[[SRC-032-faq-page]]", "[[SRC-064-information-architecture-of-isaqb-org]]", "[[SRC-068-results-page-without-narrowing-by-tag]]", "[[SRC-070-no-literature-page]]"]
related: ["[[DT-043-faq-entry]]", "[[DT-034-content-tag]]", "[[DT-036-site-search]]", "[[FR-004-rank-and-group-results]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[GOAL-005-multilingual-platform]]", "[[STK-007-editorial-team]]", "[[ISS-023-which-language-version-does-a-link-point-to]]", "[[DT-047-site-vocabulary]]", "[[CC-001-information-architecture]]", "[[FR-072-point-to-the-curricula-instead-of-recommending-books]]"]
tags: [functional-requirement, faq]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: display
order: 7
goal: ["[[GOAL-004-clear-path-to-certification]]"]
delivery:
delivery-checked:
---

# Answer frequent questions on pages of their own

## Story

As a **visitor** I want **each frequent question answered at an address of its own**, so that **the search finds the answer and I can send someone a link to it**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** an [[DT-043-faq-entry|FAQ entry]] **then** it is a page of its own with its own address, for example `/en/faq/exam-fees`.
- **Given** an FAQ entry **then** it carries the main [[DT-034-content-tag|content tag]] "FAQ" and its topic's content tags as further tags, so the [[DT-036-site-search|site search]] shows it in the FAQ group.
- **Given** the FAQ overview page **then** it lists every entry under the heading of its FAQ topic, with jump links to the headings at the top. It has no filters and works without JavaScript ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).
- **Given** the FAQ topics **then** they are Certifications, Exams, Credit points, Trainings, Membership and About us, with their names from the [[DT-047-site-vocabulary|site vocabulary]] ([[SRC-064-information-architecture-of-isaqb-org#Decisions in the opening round|SRC-064]]). The topics are a fixed list. Further topics are added by a developer when the [[STK-007-editorial-team|editorial team]] asks ([[SRC-032-faq-page#Closing round|SRC-032, Q1]]).
- **Given** an FAQ entry that applies to one CPSA level only **then** its question names the level, because the topic no longer does.
- **Given** an answer that needs a fact with a home elsewhere, such as the exam fees or the credit point rules **then** the answer links that home and does not repeat the fact ([[SRC-032-faq-page#Decisions in the opening round|SRC-032]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - Which language version a link in an answer points to: [[ISS-023-which-language-version-does-a-link-point-to|ISS-023]].
