---
id: FR-018
type: functional-requirement
title: Show the public certification body page
status: draft
created: 2026-12-16
updated: 2026-12-21
sources: ["[[SRC-029-certification-body-profiles]]", "[[SRC-036-social-media-links-on-isaqb-org]]"]
related: ["[[DT-040-certification-body-page]]", "[[DT-014-certification-body]]", "[[DT-041-exam-type]]", "[[DT-034-content-tag]]", "[[FR-019-maintain-the-certification-body-profiles]]", "[[FR-015-show-the-public-provider-page]]"]
tags: [functional-requirement, certification-body]
stereotype: agile
level: story
parent: ["[[FR-017-certification-body-profiles]]"]
building-blocks: []
priority: Must
lane: display
order: 4
goal: ["[[GOAL-004-clear-path-to-certification]]"]
delivery:
delivery-checked:
---

# Show the public certification body page

## Story

As a [[STK-004-certification-prospect|certification prospect]] I want **a page for every licensed certification body**, so that **I can judge where to take my exam and contact the body**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a licensed [[DT-014-certification-body|certification body]] **then** atrium shows its [[DT-040-certification-body-page|certification body page]].
- **Given** the page **then** it shows name, logo, description, postal address, contact email, website link, up to five social media links ([[SRC-036-social-media-links-on-isaqb-org#Closing round|SRC-036, Q3]]), the countries the body holds exams in, its exam languages, the CPSA levels it examines and its [[DT-041-exam-type|exam types]].
- **Given** the page **then** it states that it is not the body's official website, and links to that website ([[SRC-029-certification-body-profiles#Closing round|SRC-029, Q3]]).
- **Given** the page **then** it shows no exam fees. They appear once, on the certification path page.
- **Given** the site search **then** the page carries the main [[DT-034-content-tag|content tag]] "Certification body".

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
