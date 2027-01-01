---
id: FR-053
type: functional-requirement
title: Find an accredited training
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-049-find-an-accredited-training]]", "[[SRC-055-email-from-the-board-on-the-training-finder]]", "[[SRC-060-no-training-prices-no-availability]]"]
related: ["[[DT-028-training-finder]]", "[[DT-020-training-date]]", "[[DT-021-training-format]]", "[[DT-030-provider-page]]", "[[DT-032-module-page]]", "[[DT-051-cooperating-provider]]", "[[STK-001-training-provider]]", "[[EIF-003-diwan]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[FR-057-check-training-dates-by-rules]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[QR-003-every-core-task-by-keyboard-alone]]", "[[QR-010-the-training-finder-keeps-up-with-filtering]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[ISS-046-how-does-atrium-check-that-a-training-date-is-accredited]]", "[[CON-006-atrium-shows-no-training-prices-and-no-availability]]"]
tags: [functional-requirement, training-finder]
stereotype: use-case
level: sea
parent: []
building-blocks: ["[[BB-002-training-finder]]"]
priority: Must
lane: backbone
order:
goal: ["[[GOAL-003-fast-training-date-search]]"]
delivery:
delivery-checked:
primary-actor: "[[STK-004-certification-prospect]]"
scope-building-block: "[[CTX-001-atrium-context]]"
---

# Find an accredited training

## Goal

**Primary actor.** see `primary-actor:` · **Supporting actors.** [[STK-001-training-provider|training provider]], which maintains its [[DT-020-training-date|training dates]]
**Scope.** see `scope-building-block:` · **Goal.** Find a fitting training date of an accredited training and get to the provider's booking page.

## Rationale

Prospects reach a training without detours, and providers receive bookings ([[GOAL-003-fast-training-date-search|GOAL-003]]). atrium itself never books.

## Stakeholders & interests

- [[STK-004-certification-prospect|Certification prospect]]: a trustworthy training that fits the learning goal and the practical constraints.
- [[STK-001-training-provider|Training provider]]: found with correct dates, on equal terms with all others ([[GOAL-009-fairness-towards-providers-and-trainers|GOAL-009]]).
- iSAQB: accredited trainings are recognisable as such, and atrium stays neutral.

## Preconditions

- The [[DT-028-training-finder|training finder]] holds all upcoming training dates that the interim service ([[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]]) or, later, [[EIF-003-diwan|DIWAN]] delivers.

## Trigger

The prospect wants to book a training, with or without a module already chosen.

## Main flow

1. The prospect opens the training finder, without login.
2. atrium shows all upcoming dates of all accredited providers, the hit count and the filters.
3. The prospect sets one or more filters.
4. atrium updates list and hit count at once.
5. The prospect compares the dates in the list. There is no separate view of a single date ([[SRC-049-find-an-accredited-training#Decisions in the opening round|SRC-049]]).
6. The prospect follows the booking link of a date.
7. atrium opens the provider's booking page in a new tab and keeps the filters. Booking and payment happen there.

### Filters

All filters are optional and combine with AND. Each takes one value, except Provider ([[SRC-049-find-an-accredited-training#Decisions in the opening round|SRC-049]]). Each set filter is visible and can be removed on its own.

| Filter | Rule | Priority |
|---|---|---|
| Level | Foundation, Advanced. Expert Level has no trainings and is no value. | Must |
| Module | Only modules with upcoming dates, each with its count. Choosing a module sets the level. | Must |
| [[DT-021-training-format\|Training format]] | Classroom, online and hybrid. eLearning follows after the first release ([[SRC-049-find-an-accredited-training#Closing round\|SRC-049, Q4]]). | Must |
| Language | The language the training is held in. | Must |
| Country | Shows only dates held there: classroom and hybrid. | Must |
| City | Only cities of the chosen country that have dates. | Must |
| Month | One list such as "March 2027", up to 18 months ahead. The first day lies in the month. eLearning fits if its availability period overlaps the month. | Must |
| Provider | Tag-style: the prospect types part of a name and picks providers. Each picked one appears as a tag that can be removed, and dates of any of them match. Alphabetical, each with its count, never preset. | Should |
| Trainer | Alphabetical, across providers. Not in the first release, and neither are trainer names in the list. | Should |

### List

- **As of.** Above the list, atrium always shows how current the data is, for example "Training dates as of 9 January 2027".
- **Order.** Grouped by month, then by first day. Dates with the same first day appear in random order, stable for the day ([[GOAL-009-fairness-towards-providers-and-trainers|GOAL-009]]). eLearning without a fixed start forms the last group, "eLearning, available any time".
- **Entry.** Module, level, first and last day, training format, language, location (city and country, "online", or both for hybrid), provider with a link to its [[DT-030-provider-page|provider page]], booking link and "Add to calendar" ([[FR-055-add-a-training-date-to-the-calendar|FR-055]]).
- **Neutral.** No date is larger, coloured or otherwise preferred. No paid placement.
- **No prices, no availability.** Neither here nor on the provider page ([[CON-006-atrium-shows-no-training-prices-and-no-availability|CON-006]]).
- **Visibility.** A date drops out after its last day. Dates of providers without a valid accreditation do not appear.
- **Booking link.** The provider is responsible for it. atrium does not check it and asks for no personal data.

## Extensions

- *3a.* The prospect has not chosen a module yet → chooses one from the learning topics and returns with the module preset.
- *3b.* A filter cannot apply → atrium clears it, switches it off and says why in its place: Module with level "Foundation", Country and City with training format "online" or "eLearning".
- *3c.* A value would find nothing together with the other set filters → it stays visible, greyed out.
- *3d.* A link holds a combination that cannot apply, for example Foundation with an Advanced Level module → the level wins, the module is dropped.
- *4a.* No date matches → atrium says "No training dates for …" and names every set filter. The prospect removes filters one by one. If the module has no dates at all, the message links to the [[DT-032-module-page|module page]] and the provider list.
- *5a.* Many dates match → the prospect narrows further, shares the search ([[FR-054-share-the-search-as-a-link|FR-054]]) or adds dates to the calendar ([[FR-055-add-a-training-date-to-the-calendar|FR-055]]).

## Minimal guarantee

The prospect sees whether any accredited training meets the criteria, and can change the search without starting over.

## Success guarantee

The prospect has found a fitting date and can book or ask at the provider.

## Special requirements

- List and hit count keep up with filtering ([[QR-010-the-training-finder-keeps-up-with-filtering|QR-010]]).
- The whole flow works by keyboard alone, up to the booking link ([[QR-003-every-core-task-by-keyboard-alone|QR-003]]).
- A field without a translation falls back to English.

## Hierarchy

- **Parent:** none.
- **Children:** see `parent:` backlinks.

> [!note] Open points
> - How atrium checks the accreditation, and when it ends: [[ISS-046-how-does-atrium-check-that-a-training-date-is-accredited|ISS-046]].
