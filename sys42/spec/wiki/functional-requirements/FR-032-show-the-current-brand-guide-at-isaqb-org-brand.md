---
id: FR-032
type: functional-requirement
title: Show the current brand guide at isaqb.org/brand
status: draft
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-038-the-brand-guide-at-isaqb-org-brand]]"]
related: ["[[DR-009-keep-the-brand-guide-s-master-in-the-site-repository]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[DT-039-site-repository]]", "[[STK-007-editorial-team]]", "[[FR-021-offer-a-downloads-page-for-documents]]"]
tags: [functional-requirement, brand]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: display
order:
goal: ["[[GOAL-007-openness-of-code-and-architecture]]", "[[GOAL-008-low-cost-of-ownership]]"]
delivery:
delivery-checked:
---

# Show the current brand guide at isaqb.org/brand

## Story

As an **[[STK-007-editorial-team|editor]]** working with iSAQB's brand I want **the current brand guide at one short address, isaqb.org/brand**, so that **I never work from an outdated version**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the address isaqb.org/brand **when** a visitor opens it **then** they get the brand guide as a web page (HTML), without a login.
- **Given** the brand guide **then** a visible link downloads the same version as PDF.
- **Given** a new version of the brand guide is merged in the [[DT-039-site-repository|site repository]] **when** the site is next published **then** isaqb.org/brand shows that version, and nobody has to change an address or a link.
- **Given** the web page, the PDF and the tokens file (the guide's values as CSS) **when** their versions differ **then** the site build stops with an error.
- **Given** the brand guide's page **then** it offers no download of the logo or the tokens file ([[SRC-038-the-brand-guide-at-isaqb-org-brand#Closing round|SRC-038, Q2]]).
- **Given** a visitor from any language version of the site **then** they get the guide in English, its only language.

The guide's master is in the site repository, so there is no copy that can be out of date ([[DR-009-keep-the-brand-guide-s-master-in-the-site-repository|DR-009]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - Does isaqb.org/brand redirect to /en/brand/, as [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]] suggests, or show the guide itself?
