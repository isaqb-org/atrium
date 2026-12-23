---
id: FR-036
type: functional-requirement
title: Show the usage statistics after the login
status: draft
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-040-statistics-for-the-board-the-cto-and-atrium-members]]"]
related: ["[[FR-032-log-in-from-every-page]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[EIF-006-visitor-statistics-service]]", "[[EIF-008-keycloak]]", "[[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[STK-011-executive-board]]", "[[STK-012-product-owner]]", "[[STK-013-technical-owner]]", "[[STK-008-operator]]"]
tags: [functional-requirement, statistics]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Could
lane: platform
order:
goal: ["[[GOAL-001-atrium-vision]]"]
delivery:
delivery-checked:
---

# Show the usage statistics after the login

## Story

As a member of the **[[STK-011-executive-board|executive board]]**, as **CTO** or as **[[STK-012-product-owner|product owner]]** of atrium I want **to see how the public site is used**, so that **we decide on its content from numbers instead of guesses**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** my account has the permission "may see usage statistics" **when** I am logged in **then** the tile "Usage statistics" ([[FR-033-show-the-services-an-account-may-use|FR-033]]) opens one page, with the same numbers for everybody who may see it ([[SRC-040-statistics-for-the-board-the-cto-and-atrium-members#Decisions in the opening round|SRC-040]]).
- **Given** an account without this permission, or no login **then** neither the page nor its numbers can be reached, not even with a link that someone passed on.
- **Given** the page **then** it shows for a period I choose, compared with the period before:
  1. visitors and page views, in total and per language
  2. the most-read pages
  3. where visitors come from: search engines, partner sites, newsletter
  4. downloads, by document
  5. clicks through to [[STK-001-training-provider|training providers]], only as one total for all of them
  6. old addresses that end in "page not found" after the relaunch
- **Given** the clicks to providers **then** no page and no export names a single provider ([[GOAL-009-fairness-towards-providers-and-trainers|GOAL-009]]).
- **Given** the permission **then** the product owners, the CTO, the executive board and the council may each give it to a person or a role ([[SRC-040-statistics-for-the-board-the-cto-and-atrium-members#Closing round|SRC-040, Q3]]). It is held in [[EIF-008-keycloak|Keycloak]].
- **Given** the numbers **then** atrium fetches them from [[EIF-006-visitor-statistics-service|Plausible]] and shows them on a page of its own ([[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible|ISS-038]]).

Out of scope: atrium's own figures, such as the number of providers, training dates or profile changes. They become a story of their own once someone names the figures they need.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - Which body "the council" is, for example the Strategy Council: it has no page in this wiki yet.
