---
id: FR-015
type: functional-requirement
title: Show the public provider page
status: draft
created: 2026-12-16
updated: 2026-12-16
sources: ["[[SRC-027-provider-profile-pages]]"]
related: ["[[DT-030-provider-page]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-014-manage-provider-accounts]]", "[[FR-071-show-the-public-academic-partner-page]]"]
tags: [functional-requirement]
stereotype: agile
level: story
parent: ["[[FR-011-provider-profile-maintenance]]"]
building-blocks: []
priority: Must
lane: display
order: 1
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Show the public provider page

## Story

As a [[STK-004-certification-prospect|certification prospect]] I want **a page for every accredited provider**, so that **I can judge the provider and contact it**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** an active accredited [[DT-016-training-provider|training provider]] **then** atrium shows its [[DT-030-provider-page|provider page]] from launch on, with or without self-service.
- **Given** a profile taken over from today's isaqb.org that lacks required data **then** its page shows it as it is.
- **Given** the page **then** it shows name, logo, description, postal address, phone, email, website link, social media links, training formats, accredited CPSA trainings and upcoming [[DT-020-training-date|training dates]]. A field without a value is left out.
- **Given** the page **then** it states that it is not the provider's official website, and links to that website.
- **Given** a hidden profile **then** there is no page ([[FR-014-manage-provider-accounts|FR-014]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - Who enters the accredited CPSA trainings: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].
