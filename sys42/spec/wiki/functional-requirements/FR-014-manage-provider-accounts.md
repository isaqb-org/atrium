---
id: FR-014
type: functional-requirement
title: "Manage provider accounts"
status: draft
created: 2026-11-26
updated: 2026-12-31
sources: ["[[SRC-022-provider-profile]]", "[[SRC-027-provider-profile-pages]]", "[[SRC-028-contact-page]]", "[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-035-context-systems]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[STK-008-operator]]", "[[STK-009-is-wg]]", "[[STK-010-external-it-support]]", "[[DT-002-isaqb-association]]", "[[DT-003-isaqb-gmbh]]", "[[DT-030-provider-page]]", "[[DT-037-partner-logo-marquee]]", "[[FR-011-provider-profile-maintenance]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[DR-006-publish-profile-changes-without-review]]", "[[QR-009-every-profile-change-is-traceable]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[STK-014-academic-partner]]", "[[EIF-004-mail-server]]", "[[DT-053-organisation-profile-app]]", "[[FR-061-maintain-every-organisation-s-profile]]"]
tags: [functional-requirement, provider-profile]
stereotype: agile
level: story
parent: ["[[FR-011-provider-profile-maintenance]]"]
building-blocks: []
priority: Should
lane: platform
order: 4
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Manage provider accounts

## Story

As the [[STK-008-operator|operator]] I want **to issue logins and to hide or delete provider profiles**, so that **only contracted providers maintain a profile, and deletion stays in few hands**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a provider has a contract with the [[DT-002-isaqb-association|iSAQB association]] or the [[DT-003-isaqb-gmbh|iSAQB GmbH]] **then** the operator issues its login ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]).
- **Given** a provider is suspended or departs **when** the operator hides its profile by hand **then** there is no provider page, no logo in the [[DT-037-partner-logo-marquee|marquee]] and no login; the profile stays stored and can be shown again.
- **Given** a profile **then** only the operator and the editorial team can delete it ([[FR-061-maintain-every-organisation-s-profile|FR-061]]). A provider requests deletion in the [[DT-053-organisation-profile-app|organisation profile app]].
- **Given** providers changed their profiles during a week **then** the operator gets one email listing every changed profile, each with a link to the change ([[DR-006-publish-profile-changes-without-review|DR-006]], [[SRC-034-provider-and-academic-partner-profile-self-service#Closing round|SRC-034, Q2]]).
- **Given** a published change **then** the operator and the editorial team can revert it ([[QR-009-every-profile-change-is-traceable|QR-009]]).
- **Given** an [[STK-014-academic-partner|academic partner]] **then** the same applies to its login and profile ([[FR-024-academic-partner-profile-maintenance|FR-024]]).

The operator role is held by the [[STK-009-is-wg|Infrastructure Working Group]]. [[STK-010-external-it-support|External IT support]] works for it under contract ([[SRC-028-contact-page#Closing round|SRC-028, Q6]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.

## History

> Hiding is manual: a rare case, simplest solution, by the human, 2026-11-26.
