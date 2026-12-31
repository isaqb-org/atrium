---
id: FR-036
type: functional-requirement
title: Show the usage statistics after the login
status: draft
created: 2026-12-23
updated: 2026-12-31
sources: ["[[SRC-040-statistics-for-the-board-the-cto-and-atrium-members]]", "[[SRC-048-statistics-in-atrium]]", "[[SRC-063-usage-statistics-without-cookies]]"]
related: ["[[FR-032-log-in-from-every-page]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[EIF-006-visitor-statistics-service]]", "[[EIF-008-keycloak]]", "[[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible]]", "[[ISS-044-how-does-the-server-keep-the-statistics-page-and-its-shared]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[STK-011-executive-board]]", "[[STK-012-product-owner]]", "[[STK-013-technical-owner]]", "[[STK-008-operator]]", "[[FR-064-count-the-visits-without-cookies]]"]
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

As a member of the **[[STK-011-executive-board|executive board]]**, as **CTO** or as **[[STK-012-product-owner|product owner]]** of atrium I want **to see how iSAQB's websites are used**, so that **we decide on their content from numbers instead of guesses**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** my account has the permission "may see usage statistics" **when** I am logged in **then** the tile "Usage statistics" ([[FR-033-show-the-services-an-account-may-use|FR-033]]) opens one page, with the same numbers for everybody who may see it ([[SRC-040-statistics-for-the-board-the-cto-and-atrium-members#Decisions in the opening round|SRC-040]]).
- **Given** an account without this permission, or no login **then** the page cannot be reached, not even with its address from someone else ([[SRC-048-statistics-in-atrium#Decisions in the opening round|SRC-048]]).
- **Given** the page **then** its dashboards show, if necessary with a filter, for a period I choose, compared with the period before:
  1. visitors and page views, in total and per language
  2. the most-read pages
  3. where visitors come from: search engines, partner sites, newsletter
  4. downloads, by document
  5. clicks through to [[STK-001-training-provider|training providers]], only as one total for all of them
  6. old addresses that end in "page not found" after the relaunch
- **Given** the clicks to providers **then** no page, dashboard or export names a single provider ([[GOAL-009-fairness-towards-providers-and-trainers|GOAL-009]]). Every website on the page reports such a click to Plausible without the target address ([[SRC-048-statistics-in-atrium#Decisions in the opening round|SRC-048]]).
- **Given** the permission **then** the product owners, the CTO, the executive board and the council may each give it to a person or a role ([[SRC-040-statistics-for-the-board-the-cto-and-atrium-members#Closing round|SRC-040, Q3]]). It is held in [[EIF-008-keycloak|Keycloak]].
- **Given** the page **then** it shows [[EIF-006-visitor-statistics-service|Plausible]]'s own dashboard for each of iSAQB's websites, embedded through a shared link ([[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible|ISS-038]]). A website without a shared link keeps its tile, which says "Not available yet".
- **Given** the websites **then** the page starts with isaqb.org and [[EIF-001-public-isaqb-org|public.isaqb.org]]. Others follow when someone needs their numbers. The [[STK-012-product-owner|product owner]] creates the shared links ([[SRC-048-statistics-in-atrium#Closing round|SRC-048, Q3]]).
- **Given** the shared links **then** nobody without the permission can read them, not even in the [[DT-039-site-repository|site repository]] ([[ISS-044-how-does-the-server-keep-the-statistics-page-and-its-shared|ISS-044]]).
- **Given** a shared link that is known to have leaked **then** a new one replaces it. Until then it opens the dashboard for everybody who has it, which is accepted ([[SRC-048-statistics-in-atrium#Decisions in the opening round|SRC-048]]).
- **Given** the login is enforced for the first time **then** new shared links replace those used before. Until then the page may be open.
- **Given** the dashboards load from plausible.io **then** the privacy policy says so ([[SRC-048-statistics-in-atrium#Closing round|SRC-048, Q5]]).

Out of scope: data from Google Search Console ([[SRC-063-usage-statistics-without-cookies#Closing round|SRC-063, Q4]]), and atrium's own figures, such as the number of providers, training dates or profile changes. The own figures become a story of their own once someone names the figures they need.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - How the server enforces the login and where the shared links live: [[ISS-044-how-does-the-server-keep-the-statistics-page-and-its-shared|ISS-044]].
> - Which body "the council" is, for example the Strategy Council: it has no page in this wiki yet.
