---
id: FR-080
type: functional-requirement
title: List the outdated translations
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-075-internationalisation-i18n]]"]
related: ["[[GOAL-005-multilingual-platform]]", "[[FR-037-show-the-results-of-the-automated-checks]]", "[[FR-077-show-untranslated-text-in-english-with-a-note]]", "[[STK-007-editorial-team]]", "[[ISS-020-how-do-editors-notice-outdated-translations]]"]
tags: [functional-requirement, languages, quality]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-005-multilingual-platform]]"]
delivery:
delivery-checked:
---

# List the outdated translations

## Story

As a member of the **[[STK-007-editorial-team|editorial team]]** I want **a list of the translations that are behind their English text**, so that **visitors do not read outdated text without anyone noticing**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a translated page **then** the translation records the English version it is based on ([[SRC-075-internationalisation-i18n#Closing round|SRC-075, Q6]]).
- **Given** the English text changes afterwards **when** the site is built **then** the translation counts as outdated.
- **Given** an editor has updated the translation, or confirmed that it needs no change, **and** recorded the new English version **then** it no longer counts as outdated.
- **Given** the page "Site Metrics" ([[FR-037-show-the-results-of-the-automated-checks|FR-037]]) **then** it shows, below its other tables, the number of outdated translations and a list of them, each with a link to its page.
- **Given** an outdated translation **then** visitors still see it, and the build does not fail.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
