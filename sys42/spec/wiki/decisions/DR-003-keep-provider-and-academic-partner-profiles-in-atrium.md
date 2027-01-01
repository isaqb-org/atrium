---
id: DR-003
type: decision-record
title: Keep provider and academic-partner profiles in atrium
status: draft
created: 2026-12-16
updated: 2027-01-01
sources: ["[[SRC-026-diwan-and-atrium-content-repository]]", "[[SRC-073-context-notes]]"]
related: ["[[ISS-004-provider-profiles-in-atrium-or-diwan]]", "[[DT-029-admin-apps]]", "[[DT-026-diwan]]", "[[STK-001-training-provider]]", "[[STK-014-academic-partner]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-16
decision-makers: ["product owner"]
consulted: []
informed: ["DIWAN team"]
drivers: ["[[FR-011-provider-profile-maintenance]]"]
amends: []
superseded-by: []
---

# Keep provider and academic-partner profiles in atrium

> follows [[MADR]]

## Context and Problem Statement

[[DT-016-training-provider|Training providers]] and [[STK-014-academic-partner|academic partners]] need self-service for their profiles. [[DT-026-diwan|DIWAN]] already offers providers self-service for their [[DT-020-training-date|training dates]]. Which application maintains the profiles?

## Decision Drivers

- Training dates change often: more than 1000 a year.
- Profiles change rarely, so their self-service has low traffic.

## Considered Options

1. atrium maintains the profiles, DIWAN the training dates.
2. DIWAN maintains both, and atrium only shows the profiles.

## Decision Outcome

Chosen option: **1**. Profiles of training providers and academic partners stay in atrium, training dates stay in DIWAN.

### Consequences

- Good: atrium decides on its profile data, review and publication ([[FR-011-provider-profile-maintenance|FR-011]]).
- Bad: providers maintain data in two applications.
- Neutral: atrium needs its [[DT-029-admin-apps|admin apps]].

## More Information

- The requirements for academic-partner profiles follow later.
- Settles [[ISS-004-provider-profiles-in-atrium-or-diwan|ISS-004]].
