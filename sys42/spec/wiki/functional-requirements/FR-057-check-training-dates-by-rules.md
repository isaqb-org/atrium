---
id: FR-057
type: functional-requirement
title: Check training dates by rules
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-053-check-training-dates-by-rules]]", "[[SRC-055-email-from-the-board-on-the-training-finder]]", "[[SRC-060-no-training-prices-no-availability]]"]
related: ["[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[FR-053-find-an-accredited-training]]", "[[FR-058-clear-up-dubious-training-dates]]", "[[DT-020-training-date]]", "[[DT-051-cooperating-provider]]", "[[STK-016-training-dates-admin]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[ISS-046-how-does-atrium-check-that-a-training-date-is-accredited]]", "[[CON-006-atrium-shows-no-training-prices-and-no-availability]]"]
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

# Check training dates by rules

## Story

As a [[STK-001-training-provider|training provider]] I want **atrium to check my [[DT-020-training-date|training dates]] while I enter them**, so that **prospects find correct dates without duplicates**.

| Rule | Content | Effect |
|---|---|---|
| R1 | A provider cannot enter the same training twice with the same days, format, language and city. | refuses |
| R2 | Only the main provider publishes a date. Its [[DT-051-cooperating-provider\|cooperating provider]]s, up to 3, do not enter it again. | refuses |
| R3 | Another provider lists the same classroom training on the same days, in the same language and city, and neither names the other as cooperating provider. | warns |
| R4 | Main and cooperating provider list the same classroom training on the same days, but in different cities. | warns |
| R5 | Every date has a booking link. If an import has none, it takes the provider's homepage. | refuses |
| R6 | A course that runs over more than 7 days states how many of them are training days. | refuses |
| R7 | The city field names a city, not a country. | refuses |
| R8 | Accreditation. | open |
| R9 | The main provider of a date cannot be its cooperating provider too. | refuses |
| R10 | No text names an amount of money, such as "€", "$", "EUR" or "Euro" ([[CON-006-atrium-shows-no-training-prices-and-no-availability\|CON-006]]). | warns |

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a date breaks a rule that refuses **when** I enter or publish it **then** atrium does not accept it and names the rule and the reason.
- **Given** a date breaks a rule that warns **when** I enter or publish it **then** atrium shows the warning, and I can still publish.
- **Given** I edit a training date **then** I can read all rules there.

More rules may follow. The [[STK-016-training-dates-admin|training dates admin]] clears up what the rules find in published dates ([[FR-058-clear-up-dubious-training-dates|FR-058]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - What R8 checks: [[ISS-046-how-does-atrium-check-that-a-training-date-is-accredited|ISS-046]].
