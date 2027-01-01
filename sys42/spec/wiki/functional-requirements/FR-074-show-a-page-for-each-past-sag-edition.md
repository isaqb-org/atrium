---
id: FR-074
type: functional-requirement
title: Show a page for each past SAG edition
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-072-event-history]]"]
related: ["[[DT-056-software-architecture-gathering]]", "[[DT-055-event]]", "[[FR-073-show-upcoming-and-past-events]]", "[[STK-007-editorial-team]]", "[[FR-075-show-all-sag-editions-on-one-page]]", "[[DT-034-content-tag]]", "[[FR-007-search-all-public-content]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[DR-008-keep-addresses-in-english-in-every-language]]", "[[GOAL-005-multilingual-platform]]"]
tags: [functional-requirement, events]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: display
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Show a page for each past SAG edition

## Story

As a **visitor** I want **a short page on each past edition of the [[DT-056-software-architecture-gathering|Software Architecture Gathering]]**, so that **I can look up what it was about and find its talks years later**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a past edition **then** its page shows dates, city, venue, a short summary, the keynote speakers with their talks, and links to programme, slides and recordings on the SAG website. A part without content is left out.
- **Given** the page **then** it copies no programme and shows no photos. It links to the photos on the SAG website, if they are kept there.
- **Given** an edition has ended **then** the [[STK-007-editorial-team|editorial team]] publishes its page within four weeks ([[SRC-072-event-history#Decisions in the opening round|SRC-072]]). Before that, the events page links to the SAG website only ([[FR-073-show-upcoming-and-past-events|FR-073]]).
- **Given** an edition page **then** it exists in German and English ([[SRC-072-event-history#Closing round|SRC-072, Q2]]).
- **Given** the history **then** it starts with the SAG 2026 ([[SRC-072-event-history#Decisions in the opening round|SRC-072]]).
- **Given** a published page **then** its address, for example `/en/events/sag/2026`, never changes ([[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]], [[DR-008-keep-addresses-in-english-in-every-language|DR-008]]).
- **Given** the page **then** it carries the main [[DT-034-content-tag|content tag]] "Event", and the site search finds it, for example by the name of a speaker ([[FR-007-search-all-public-content|FR-007]]).

No release waits for these pages. The to-do for the first one: [isaqb.org-site issue 103](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/103).

The Software Architecture Forum may use the same pattern later.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
