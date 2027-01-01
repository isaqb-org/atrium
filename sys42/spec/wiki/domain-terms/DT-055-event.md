---
id: DT-055
type: domain-term
title: event
status: draft
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-071-events-page]]", "[[SRC-072-event-history]]"]
related: ["[[FR-073-show-upcoming-and-past-events]]", "[[DT-034-content-tag]]", "[[DT-001-isaqb]]", "[[STK-007-editorial-team]]", "[[ISS-052-does-the-events-page-list-every-community-meetup]]", "[[DT-019-training]]", "[[DT-020-training-date]]", "[[DT-028-training-finder]]", "[[DT-056-software-architecture-gathering]]", "[[FR-074-show-a-page-for-each-past-sag-edition]]"]
tags: ["domain-term", "atrium"]
aliases: []
translations: {de: "Veranstaltung"}
bounded-context: atrium
agreed: false
stereotype:
---

# event

**Definition.** A conference, meetup or similar gathering that [[DT-001-isaqb|iSAQB]] organises or co-organises and atrium announces on its events page.

**In context.** Has a name, a first and last day, a city or "online", and a site of its own. An event is upcoming until its last day is over, and past from then on ([[FR-073-show-upcoming-and-past-events|FR-073]]). The [[STK-007-editorial-team|editorial team]] maintains the events ([[SRC-071-events-page#Decisions in the opening round|SRC-071]]).

**Distinguish from.** Conferences of others: atrium does not list them, because it would have to choose between organisers ([[SRC-071-events-page#Closing round|SRC-071, Q1]]). [[DT-020-training-date|Training date]]: a date of an accredited [[DT-019-training|training]], found in the [[DT-028-training-finder|training finder]], never on the events page.
