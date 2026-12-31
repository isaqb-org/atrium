---
id: FR-055
type: functional-requirement
title: Add a training date to the calendar
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-051-add-training-dates-to-the-calendar]]"]
related: ["[[DT-020-training-date]]", "[[DT-024-elearning]]", "[[DT-028-training-finder]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, training-finder]
stereotype: agile
level: story
parent: ["[[FR-053-find-an-accredited-training]]"]
building-blocks: []
priority: Should
lane: backbone
order:
goal: ["[[GOAL-003-fast-training-date-search]]"]
delivery:
delivery-checked:
---

# Add a training date to the calendar

## Story

As a [[STK-004-certification-prospect|certification prospect]] I want **to add a training date to my calendar**, so that **I can check it against my schedule without keeping atrium open**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a [[DT-020-training-date|training date]] **when** I choose "Add to calendar" **then** I get an iCalendar file (ICS) with module and provider as title, the location or "online", and the booking link in the description.
- **Given** I add it **then** it appears as one all-day entry from the first to the last day, both included. It has no times, because the training data holds none ([[SRC-051-add-training-dates-to-the-calendar#Decisions in the opening round|SRC-051]]).
- **Given** an [[DT-024-elearning|eLearning]] with only an availability period **when** I add it **then** it appears as an all-day span with the note "any time within this period".
- **Given** I import the file into Apple Calendar, Google Calendar or Outlook **then** title, days, location and booking link are correct. One file format serves all of them.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
