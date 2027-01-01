---
id: FR-076
type: functional-requirement
title: Switch the language on every page
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-075-internationalisation-i18n]]"]
related: ["[[GOAL-005-multilingual-platform]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[DR-008-keep-addresses-in-english-in-every-language]]", "[[FR-077-show-untranslated-text-in-english-with-a-note]]", "[[CON-005-the-public-site-needs-no-consent-banner]]", "[[FR-035-show-the-current-brand-guide-at-isaqb-org-brand]]", "[[FR-065-show-the-information-architecture-at-isaqb-org-ia]]"]
tags: [functional-requirement, languages]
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

# Switch the language on every page

## Story

As a **visitor** I want **to switch the language on every page and stay on that page**, so that **I go on reading in my language without searching for the page again**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** any page of the public site **then** its header has a button with a globe and the code of the current language, which opens a list of all live languages. The footer has a row of the same languages ([layout decision](https://github.com/isaqb-org/atrium/issues/45)).
- **Given** the list or the row **then** each language is named in itself ("Deutsch", "English"), and the current one is marked and is no link.
- **Given** I choose another language **then** the same page opens in that language, at the same address with the other language prefix ([[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]]).
- **Given** the page is not translated into that language **then** it opens there all the same, with its text in English and a note ([[FR-077-show-untranslated-text-in-english-with-a-note|FR-077]], [[SRC-075-internationalisation-i18n#Decisions in the opening round|SRC-075]]).
- **Given** a page that exists in English only by decision, such as the brand guide ([[FR-035-show-the-current-brand-guide-at-isaqb-org-brand|FR-035]]) or the information architecture ([[FR-065-show-the-information-architecture-at-isaqb-org-ia|FR-065]]) **then** another language leads to the page above it in that language.
- **Given** a language that is not live yet **then** neither the list nor the row shows it.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
