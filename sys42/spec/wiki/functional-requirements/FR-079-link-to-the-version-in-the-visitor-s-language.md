---
id: FR-079
type: functional-requirement
title: Link to the version in the visitor's language
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-075-internationalisation-i18n]]"]
related: ["[[GOAL-005-multilingual-platform]]", "[[FR-076-switch-the-language-on-every-page]]", "[[FR-077-show-untranslated-text-in-english-with-a-note]]", "[[FR-023-answer-frequent-questions-on-pages-of-their-own]]", "[[ISS-023-which-language-version-does-a-link-point-to]]"]
tags: [functional-requirement, languages]
stereotype: agile
level: story
parent: []
building-blocks: []
priority:
lane: display
order:
goal: ["[[GOAL-005-multilingual-platform]]"]
delivery:
delivery-checked:
---

# Link to the version in the visitor's language

## Story

As a **visitor** I want **every link to lead to the version in my language**, so that **I do not change the language by following a link**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a link from one page of the public site to another **then** it opens in the language of the page it is on, translated or with the English text and a note ([[FR-077-show-untranslated-text-in-english-with-a-note|FR-077]], [[SRC-075-internationalisation-i18n#Closing round|SRC-075, Q4]]).
- **Given** a link to a document **then** it leads to the version in the language of the page, if there is one, otherwise to the English one.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - The priority is not set yet.
