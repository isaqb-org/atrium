---
id: FR-078
type: functional-requirement
title: Lead from a translated article to its original
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-075-internationalisation-i18n]]"]
related: ["[[GOAL-005-multilingual-platform]]", "[[FR-077-show-untranslated-text-in-english-with-a-note]]", "[[STK-007-editorial-team]]", "[[ISS-033-who-translates-content-that-is-missing-in-german]]"]
tags: [functional-requirement, languages, blog]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: display
order:
goal: ["[[GOAL-005-multilingual-platform]]"]
delivery:
delivery-checked:
---

# Lead from a translated article to its original

## Story

As a **visitor** I want **an article that is a translation to lead me to its original in my language**, so that **I read the author's own text instead of the English translation**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** an article on isaqb.org that is a translation of an article on another website **then** the [[STK-007-editorial-team|editorial team]] can store the address and the language of the original with it ([[SRC-075-internationalisation-i18n#Decisions in the opening round|SRC-075]]).
- **Given** such an article is not translated into the language of the page **and** its original is in that language **then** the note ([[FR-077-show-untranslated-text-in-english-with-a-note|FR-077]]) links to the original and names its website, for example "Read the German original at arc42.de".
- **Given** the original is in another language than the page **then** the note does not link to it.
- **Given** the article's own text names its original **then** that sentence stays.

On 2026-12-31 this concerned 12 of the 24 blog posts that exist only in English ([atrium#60](https://github.com/isaqb-org/atrium/issues/60)): each ends with a link to its German original.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
