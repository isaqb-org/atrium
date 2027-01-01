---
id: FR-072
type: functional-requirement
title: Point to the curricula instead of recommending books
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-070-no-literature-page]]"]
related: ["[[FR-023-answer-frequent-questions-on-pages-of-their-own]]", "[[DT-043-faq-entry]]", "[[DT-012-curriculum]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[CC-001-information-architecture]]", "[[CON-008-atrium-favours-no-provider-trainer-or-certification-body]]", "[[EIF-001-public-isaqb-org]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, faq]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: display
order:
goal: ["[[GOAL-004-clear-path-to-certification]]"]
delivery:
delivery-checked:
---

# Point to the curricula instead of recommending books

## Story

As a [[STK-004-certification-prospect|certification prospect]] I want **to learn where the literature on my topic is listed**, so that **I can prepare with sources that fit the [[DT-012-curriculum|curriculum]]**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the site **then** it has no page for recommended literature, and no menu, footer or search result leads to one.
- **Given** the [[DT-043-faq-entry|FAQ entry]] "Which books should I read?" **then** it says that most curricula contain extensive reference lists with the literature on their topic, and links to the Foundation Level curriculum on [[EIF-001-public-isaqb-org|public.isaqb.org]] as an example.
- **Given** the FAQ **then** a second entry, "What should I read for the Foundation Level training and exam?", stands under the topic Exams ([[SRC-070-no-literature-page#Closing round|SRC-070, Q1]]). In one short paragraph it points to the reference list in the Foundation Level curriculum, and links to it on public.isaqb.org.
- **Given** any FAQ entry or other page **then** it recommends no individual books. An entry that needs literature links to one of the two entries above. Blog articles and news items may mention books ([[SRC-070-no-literature-page#Closing round|SRC-070, Q2]], [[SRC-070-no-literature-page#Decisions in the opening round|SRC-070]]).
- **Given** the English or German address of today's literature page **when** a visitor opens it **then** it redirects permanently to the entry "Which books should I read?" in the same language ([[FR-031-keep-today-s-page-addresses-urls-working|FR-031]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
