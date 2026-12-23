---
id: FR-028
type: functional-requirement
title: Tell a provider when its accredited curricula change
status: draft
created: 2026-12-17
updated: 2026-12-23
sources: ["[[SRC-035-context-systems]]", "[[SRC-038-login-on-the-public-site]]"]
related: ["[[EIF-002-isaqb-ldap-directory]]", "[[EIF-004-mail-server]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]"]
tags: [functional-requirement, provider-profile]
stereotype: agile
level: story
parent: ["[[FR-011-provider-profile-maintenance]]"]
building-blocks: []
priority: Could
lane: platform
order: 8
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Tell a provider when its accredited curricula change

## Story

As a [[STK-001-training-provider|training provider]] I want **to be told when my accredited CPSA curricula change on atrium**, so that **I notice a mistake before prospects do**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the LDAP copy job ([[FR-026-copy-ldap-data-into-the-profiles|FR-026]]) finds that a provider's accredited curricula changed **then** atrium emails the provider, naming the curricula added and removed.
- **Given** such an email **then** it goes to the email address of the provider's LDAP account and to the public contact email of its profile, if it has one.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - Whether accredited curricula come from LDAP at all: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].
