---
id: FR-064
type: functional-requirement
title: Count the visits without cookies
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-063-usage-statistics-without-cookies]]"]
related: ["[[STK-012-product-owner]]", "[[EIF-006-visitor-statistics-service]]", "[[DT-016-training-provider]]", "[[DT-028-training-finder]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[CON-005-the-public-site-needs-no-consent-banner]]", "[[CON-008-atrium-favours-no-provider-trainer-or-certification-body]]", "[[FR-036-show-the-usage-statistics-after-the-login]]", "[[ISS-049-may-isaqb-org-count-visits-without-consent]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, statistics]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-001-atrium-vision]]"]
delivery:
delivery-checked:
---

# Count the visits without cookies

## Story

As the [[STK-012-product-owner|product owner]] I want **isaqb.org to count its visits from the first day on**, so that **we see which content is used, and which old addresses fail after the relaunch**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a visitor opens a page **then** the [[EIF-006-visitor-statistics-service|visitor statistics service]] counts it, together with the language of the page and where the visitor came from.
- **Given** a visitor downloads a file, submits a form or follows a link to another website **then** this is counted, without what was entered in the form.
- **Given** an old address that ends in "page not found" **then** this is counted with the address.
- **Given** a click to a [[DT-016-training-provider|training provider]] **then** it is counted without saying which provider. The numbers never influence the order of providers ([[GOAL-009-fairness-towards-providers-and-trainers|GOAL-009]], [[CON-008-atrium-favours-no-provider-trainer-or-certification-body|CON-008]]).
- **Given** a visitor types a search term or sets a filter in the [[DT-028-training-finder|training finder]] **then** neither is recorded ([[SRC-063-usage-statistics-without-cookies#Decisions in the opening round|SRC-063]]).
- **Given** a visitor comes back on another day or visits another website **then** the service does not recognise them.
- **Given** any page **then** counting sets no cookie and writes nothing to browser storage ([[CON-005-the-public-site-needs-no-consent-banner|CON-005]]).
- **Given** the privacy policy **then** it names the service and what it records.

The numbers are not complete. The service recognises a visitor for one day only, ad blockers hide some visits, and visits without JavaScript are not counted. This is accepted, because trends are enough ([[SRC-063-usage-statistics-without-cookies#Decisions in the opening round|SRC-063]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - Whether counting is allowed without consent: [[ISS-049-may-isaqb-org-count-visits-without-consent|ISS-049]].
