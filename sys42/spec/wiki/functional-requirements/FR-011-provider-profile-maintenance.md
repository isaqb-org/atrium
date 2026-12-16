---
id: FR-011
type: functional-requirement
title: "Provider profile maintenance"
status: draft
created: 2026-11-26
updated: 2026-12-16
sources: ["[[SRC-022-provider-profile]]", "[[SRC-027-provider-profile-pages]]"]
related: ["[[DT-030-provider-page]]", "[[DT-029-admin-app]]", "[[STK-001-training-provider]]", "[[ISS-004-provider-profiles-in-atrium-or-diwan]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-013-review-a-profile-change-before-publication]]", "[[FR-014-manage-provider-accounts]]", "[[STK-007-editorial-team]]", "[[STK-008-operator]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[FR-015-show-the-public-provider-page]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]"]
tags: [functional-requirement, provider-profile]
stereotype: agile
level: feature
parent: []
building-blocks: []
priority: Should
lane: platform
order: 1
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Provider profile maintenance

## Story

As a [[STK-001-training-provider|training provider]] I want **to keep my own profile on atrium up to date**, so that **prospects see correct and current information about me**.

**PROBLEM / GOAL**

Every accredited provider has a [[DT-030-provider-page|provider page]] and a logo in the [[DT-037-partner-logo-marquee|partner logo marquee]]. Providers maintain the content themselves; iSAQB checks every change before it goes public.

**Requirements in short.**
- Every accredited provider has a public page ([[FR-015-show-the-public-provider-page|FR-015]]).
- A profile needs name, logo, description in German and English, postal address, website, email and at least one training format. Phone and social media links are optional. These rules apply to every change after launch; existing profiles are shown as they are.
- iSAQB sets the accredited CPSA trainings. Who enters them is open ([[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]]).
- Providers create and edit their own profile ([[FR-012-edit-the-own-provider-profile|FR-012]]), a reviewer checks each change ([[FR-013-review-a-profile-change-before-publication|FR-013]]), the operator manages accounts ([[FR-014-manage-provider-accounts|FR-014]]).
- Login uses Keycloak with LDAP ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]).

**Success metric(s).**
- At launch, 100 % of active providers have a complete profile in German and English, whoever entered it.
- Once self-service runs, 90 % of profile changes are approved or rejected within 5 working days.

**Scope.** in: the public page, login, editing the own profile, review before publication, hiding and deleting · out: [[DT-020-training-date|training dates]], maintained in [[DT-026-diwan|DIWAN]].

**Launch.** Self-service comes after launch. Until then, the [[STK-007-editorial-team|editorial team]] or the [[STK-008-operator|operator]] enters the profiles.

## Hierarchy

- **Parent:** none.
- **Children:** projected from the `parent:` backlinks.

> [!note] Open points
> None.
