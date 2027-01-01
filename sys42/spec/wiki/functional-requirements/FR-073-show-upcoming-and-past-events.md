---
id: FR-073
type: functional-requirement
title: Show upcoming and past events
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-071-events-page]]", "[[SRC-072-event-history]]"]
related: ["[[DT-055-event]]", "[[STK-007-editorial-team]]", "[[DT-034-content-tag]]", "[[FR-007-search-all-public-content]]", "[[CC-001-information-architecture]]", "[[ISS-052-does-the-events-page-list-every-community-meetup]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[DT-056-software-architecture-gathering]]", "[[FR-074-show-a-page-for-each-past-sag-edition]]", "[[FR-075-show-all-sag-editions-on-one-page]]"]
tags: [functional-requirement, events]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: display
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Show upcoming and past events

## Story

As a **visitor** I want **to see which [[DT-055-event|events]] are coming up, when and where**, so that **I can decide whether to take part**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the events page **then** each event shows its name, its dates, its city or "online", and a link to its own site, and nothing else. A past edition of the [[DT-056-software-architecture-gathering|Software Architecture Gathering]] links to its edition page instead, as soon as that exists ([[FR-074-show-a-page-for-each-past-sag-edition|FR-074]], [[SRC-072-event-history#Closing round|SRC-072, Q1]]).
- **Given** the day after the last day of an event **then** the event stands under "past events", without anyone editing it.
- **Given** the past events **then** they stay listed for good, newest first ([[SRC-071-events-page#Closing round|SRC-071, Q2]]).
- **Given** a conference that iSAQB neither organises nor co-organises **then** the page does not list it ([[SRC-071-events-page#Closing round|SRC-071, Q1]]).
- **Given** the iSAQB community meetups **then** they are one standing entry that links to the community page and never moves to the past events ([[SRC-071-events-page#Decisions in the opening round|SRC-071]]).
- **Given** a new or changed event **then** the [[STK-007-editorial-team|editorial team]] enters it as content, without a developer.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - Whether the page lists every community meetup: [[ISS-052-does-the-events-page-list-every-community-meetup|ISS-052]].
