---
id: FR-037
type: functional-requirement
title: Show the results of the automated checks
status: draft
created: 2026-12-23
updated: 2027-01-01
sources: ["[[SRC-041-quality-page-of-the-public-site]]", "[[SRC-075-internationalisation-i18n]]"]
related: ["[[FR-033-show-the-services-an-account-may-use]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[STK-011-executive-board]]", "[[STK-012-product-owner]]", "[[STK-013-technical-owner]]", "[[FR-080-list-the-outdated-translations]]"]
tags: [functional-requirement, quality]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Could
lane: display
order:
goal: ["[[GOAL-006-technical-excellence-of-the-running-site]]", "[[GOAL-007-openness-of-code-and-architecture]]"]
delivery:
delivery-checked:
---

# Show the results of the automated checks

## Story

As a member of the **[[STK-011-executive-board|executive board]]**, as **CTO** or as **[[STK-012-product-owner|product owner]]** of atrium I want **to see what the automated checks found in the published site**, so that **I know its technical state without asking the developers**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the address isaqb.org/site-metrics **when** anybody opens it **then** it redirects to /en/site-metrics/ ([[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]]), which shows the results without a login ([[SRC-041-quality-page-of-the-public-site#Decisions in the opening round|SRC-041]]).
- **Given** the page **then** its title is "Site Metrics" ([[SRC-041-quality-page-of-the-public-site#Closing round|SRC-041, Q4]]), and it shows for the published version:
  1. when it was built
  2. the number of pages
  3. how many internal links were checked, and how many are broken
  4. how many links to other websites were checked, and how many had issues
  5. how many files the spell check read, and how many issues it found
  6. below these tables: the number of outdated translations, with a link to each page ([[FR-080-list-the-outdated-translations|FR-080]], [[SRC-075-internationalisation-i18n#Closing round|SRC-075, Q6]])
- **Given** links to other websites with issues **then** the page lists their addresses, except for links in profiles of training providers, academic partners and certification bodies: these it only counts ([[SRC-041-quality-page-of-the-public-site#Closing round|SRC-041, Q1]]).
- **Given** a check that did not run for this version **then** the page says so.
- **Given** the page **then** it shows no internal details such as logs or server names.
- **Given** a search engine **then** the page asks it not to list it (noindex).
- **Given** I am logged in and hold one of these roles **then** a tile leads to the page ([[FR-033-show-the-services-an-account-may-use|FR-033]]).

Out of scope for now: the results of accessibility checks. They follow once the build has such a check.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - Which other official roles get the tile, besides the executive board, the CTO and the product owners.
