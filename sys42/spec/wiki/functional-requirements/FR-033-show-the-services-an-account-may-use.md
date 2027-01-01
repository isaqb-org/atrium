---
id: FR-033
type: functional-requirement
title: Show the services an account may use
status: draft
created: 2026-12-23
updated: 2027-01-01
sources: ["[[SRC-038-login-on-the-public-site]]", "[[SRC-041-quality-page-of-the-public-site]]", "[[SRC-040-statistics-for-the-board-the-cto-and-atrium-members]]", "[[SRC-044-members-page]]", "[[SRC-048-statistics-in-atrium]]", "[[SRC-054-clear-up-dubious-training-dates]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[FR-032-log-in-from-every-page]]", "[[FR-037-show-the-results-of-the-automated-checks]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[EIF-003-diwan]]", "[[EIF-006-visitor-statistics-service]]", "[[EIF-008-keycloak]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[ISS-035-what-can-people-change-under-master-data-self-service]]", "[[ISS-008-core-tasks-for-alumni-members-and-employers]]", "[[FR-036-show-the-usage-statistics-after-the-login]]", "[[ISS-030-what-does-the-login-page-offer-each-group]]", "[[FR-044-edit-the-own-member-profile]]", "[[STK-016-training-dates-admin]]", "[[FR-058-clear-up-dubious-training-dates]]", "[[FR-061-maintain-every-organisation-s-profile]]", "[[STK-007-editorial-team]]"]
tags: [functional-requirement, login]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Show the services an account may use

## Story

As **someone who has logged in** I want **to see the services my account may use, one tile each**, so that **I get to the right function or app with one click**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I am logged in **then** I see a tile for each service meant for my account, and none for other services ([[SRC-038-login-on-the-public-site#Decisions in the opening round|SRC-038]]).
- **Given** a service meant for me that is not available yet **then** its tile is greyed out, says so in words and leads nowhere.
- **Given** the tile "Training dates maintenance" **then** a very short text on it says that it is for training providers and training dates admins ([[SRC-054-clear-up-dubious-training-dates#Closing round|SRC-054, Q1]]).
- **Given** an available service **when** I choose its tile **then** its function or app opens.
- **Given** a test version without [[EIF-008-keycloak|Keycloak]] **then** it shows all tiles, greyed out except for services that need no login ([[SRC-041-quality-page-of-the-public-site#Closing round|SRC-041, Q3]]) and the usage statistics, until the login is enforced ([[SRC-048-statistics-in-atrium#Closing round|SRC-048, Q6]]).

| Service | For | Leads to |
|---|---|---|
| Training provider data maintenance | people assigned to a [[STK-001-training-provider|training provider]] in LDAP, and the [[STK-007-editorial-team|editorial team]] ([[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q10]]) | [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-061-maintain-every-organisation-s-profile|FR-061]] |
| Academic partner data maintenance | [[STK-014-academic-partner|academic partners]] and the editorial team | [[FR-025-edit-the-own-academic-partner-profile|FR-025]], [[FR-061-maintain-every-organisation-s-profile|FR-061]] |
| Training dates maintenance | training providers and the [[STK-016-training-dates-admin|training dates admin]], until [[DT-026-diwan|DIWAN]] goes live | [[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]] |
| DIWAN | training providers | [[EIF-003-diwan|DIWAN]] |
| Member data maintenance | [[STK-003-member|members]] | [[FR-044-edit-the-own-member-profile|FR-044]] |
| Usage statistics | [[STK-011-executive-board|executive board]], CTO, [[STK-012-product-owner|product owner]] | [[FR-036-show-the-usage-statistics-after-the-login|FR-036]] |
| Site Metrics | executive board, CTO, product owner, other official roles | [[FR-037-show-the-results-of-the-automated-checks|FR-037]] |

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - What an account sees that no service is meant for: [[ISS-030-what-does-the-login-page-offer-each-group|ISS-030]].
