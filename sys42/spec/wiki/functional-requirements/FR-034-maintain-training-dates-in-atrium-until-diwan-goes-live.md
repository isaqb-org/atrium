---
id: FR-034
type: functional-requirement
title: Maintain training dates in atrium until DIWAN goes live
status: draft
created: 2026-12-23
updated: 2026-12-31
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-053-check-training-dates-by-rules]]", "[[SRC-054-clear-up-dubious-training-dates]]", "[[SRC-049-find-an-accredited-training]]"]
related: ["[[DT-020-training-date]]", "[[DT-026-diwan]]", "[[DT-028-training-finder]]", "[[DT-029-admin-apps]]", "[[EIF-003-diwan]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[ISS-013-how-does-atrium-get-the-training-data-from-diwan]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[STK-001-training-provider]]", "[[ISS-036-how-does-the-interim-service-store-and-publish-training-date]]", "[[ISS-037-how-do-the-training-dates-move-from-atrium-to-diwan]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[FR-053-find-an-accredited-training]]", "[[FR-057-check-training-dates-by-rules]]", "[[FR-058-clear-up-dubious-training-dates]]", "[[STK-016-training-dates-admin]]", "[[DT-021-training-format]]"]
tags: [functional-requirement, training-dates]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: platform
order:
goal: ["[[GOAL-003-fast-training-date-search]]"]
delivery:
delivery-checked:
---

# Maintain training dates in atrium until DIWAN goes live

## Story

As a [[STK-001-training-provider|training provider]] I want **to maintain my training dates in atrium until DIWAN goes live**, so that **prospects find my current dates from the first day on**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** [[DT-026-diwan|DIWAN]] is not live yet **when** I am logged in **then** I can create, change and delete my own [[DT-020-training-date|training dates]], and no other provider's. The [[STK-016-training-dates-admin|training dates admin]] can do this for every provider ([[FR-058-clear-up-dubious-training-dates|FR-058]]).
- **Given** I enter a training date **then** I can choose classroom, online or hybrid as its [[DT-021-training-format|training format]]. Classroom and hybrid need a country and a city.
- **Given** I enter or publish a training date **then** atrium checks it by the rules of [[FR-057-check-training-dates-by-rules|FR-057]].
- **Given** a training date I saved **then** it appears in the [[DT-028-training-finder|training finder]]. How fast, and whether iSAQB checks it first, is open ([[ISS-036-how-does-the-interim-service-store-and-publish-training-date|ISS-036]]).
- **Given** DIWAN goes live **then** it replaces this service, and providers maintain their training dates there only ([[SRC-038-login-on-the-public-site#Decisions in the opening round|SRC-038]]).
- **Given** DIWAN goes live **then** the training dates entered in atrium are handed over to it, and no provider enters them again ([[SRC-038-login-on-the-public-site#Closing round|SRC-038, Q3]]).

The dates are stored in SQLite ([[SRC-037-roadmap-first-production-release-of-isaqb-org|SRC-037]]).

**If the service is late.** The first release does not wait for it. The site then shows the training dates from a static data file, filled from today's site on 2027-01-07, and changes are entered by hand ([[RDM-001-first-production-release-of-isaqb-org|RDM-001]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - How the dates reach the site, how fast, and whether iSAQB checks them first: [[ISS-036-how-does-the-interim-service-store-and-publish-training-date|ISS-036]].
> - How the dates move to DIWAN: [[ISS-037-how-do-the-training-dates-move-from-atrium-to-diwan|ISS-037]].
> - How DIWAN's training dates reach atrium afterwards: [[ISS-013-how-does-atrium-get-the-training-data-from-diwan|ISS-013]].
