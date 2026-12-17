---
id: FR-026
type: functional-requirement
title: Copy LDAP data into the profiles
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]"]
related: ["[[EIF-002-isaqb-ldap-directory]]", "[[DT-044-profile-repository]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[STK-008-operator]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[QR-005-the-public-site-works-without-the-admin-app]]"]
tags: [functional-requirement, provider-profile, academic-partner-profile]
stereotype: agile
level: story
parent: ["[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]"]
building-blocks: []
priority: Should
lane: platform
order: 7
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Copy LDAP data into the profiles

## Story

As a [[STK-001-training-provider|training provider]] or [[STK-014-academic-partner|academic partner]] I want **the data iSAQB keeps about my organisation in LDAP to appear on my profile without entering it again**, so that **it is the same in every iSAQB system**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** an organisation's name, postal address and descriptions in the [[EIF-002-isaqb-ldap-directory|LDAP directory]] **then** a scheduled job copies them into its profile in the [[DT-044-profile-repository|profile repository]], without review ([[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]]).
- **Given** the operator changes one of these fields in LDAP **then** the change is public within 24 hours.
- **Given** the job finds no change **then** it changes nothing and starts no site build.
- **Given** these fields in the [[DT-029-admin-app|admin app]] **then** they are shown read-only, with a note that the [[STK-008-operator|operator]] changes them.
- **Given** LDAP cannot be reached **then** the profiles keep their last copied values, and the public site is unaffected ([[QR-005-the-public-site-works-without-the-admin-app|QR-005]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - How LDAP holds descriptions in several languages: [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]].
> - Whether accredited CPSA trainings come from LDAP too: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].
