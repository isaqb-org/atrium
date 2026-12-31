---
id: FR-011
type: functional-requirement
title: "Provider profile maintenance"
status: draft
created: 2026-11-26
updated: 2026-12-31
sources: ["[[SRC-022-provider-profile]]", "[[SRC-027-provider-profile-pages]]", "[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-030-provider-page]]", "[[DT-029-admin-apps]]", "[[STK-001-training-provider]]", "[[ISS-004-provider-profiles-in-atrium-or-diwan]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-014-manage-provider-accounts]]", "[[STK-007-editorial-team]]", "[[STK-008-operator]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[FR-015-show-the-public-provider-page]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-006-publish-profile-changes-without-review]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[DT-044-profile-repository]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[FR-032-log-in-from-every-page]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[RDM-002-first-version-of-the-provider-profile-self-service]]", "[[RDM-004-complete-provider-profile-self-service]]", "[[DT-053-organisation-profile-app]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[FR-061-maintain-every-organisation-s-profile]]", "[[FR-062-take-over-the-existing-profiles]]", "[[FR-063-send-profile-changes-to-ldap]]"]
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

Every accredited provider has a [[DT-030-provider-page|provider page]] and a logo in the [[DT-037-partner-logo-marquee|partner logo marquee]]. Providers maintain the content themselves. iSAQB trusts them: a change goes public without a check, and the operator or the editorial team can revert it ([[DR-006-publish-profile-changes-without-review|DR-006]], [[SRC-038-login-on-the-public-site#Closing round|SRC-038, Q5]]).

**Requirements in short.**
- Every accredited provider has a public page ([[FR-015-show-the-public-provider-page|FR-015]]).
- A profile needs name, logo, postal address and website. Everything else is optional: description, email, phone, social media links and training formats ([[SRC-038-login-on-the-public-site#Closing round|SRC-038, Q6]]). These rules apply to every change after launch; existing profiles are shown as they are.
- iSAQB changes the name, in LDAP only. The provider edits the rest. Postal address and descriptions are kept in step with LDAP ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]], [[FR-026-copy-ldap-data-into-the-profiles|FR-026]], [[FR-063-send-profile-changes-to-ldap|FR-063]]).
- iSAQB sets the accredited CPSA trainings. Who enters them is open ([[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]]).
- Providers create and edit their own profile ([[FR-012-edit-the-own-provider-profile|FR-012]]). Changes are published without review ([[DR-006-publish-profile-changes-without-review|DR-006]]). The operator manages accounts, is notified of changes and can revert them ([[FR-014-manage-provider-accounts|FR-014]]). The editorial team can maintain every profile ([[FR-061-maintain-every-organisation-s-profile|FR-061]]).
- Profiles are kept in the [[DT-053-organisation-profile-app|organisation profile app]] ([[DR-012-keep-organisation-profiles-in-sqlite|DR-012]]). The existing ones are taken over ([[FR-062-take-over-the-existing-profiles|FR-062]]).
- Login uses Keycloak with LDAP ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]).

**Success metric(s).**
- At launch, 100 % of active providers have a profile with name, logo, postal address and website, whoever entered it.
- Once self-service runs, every saved change is public within one hour ([[QR-006-a-profile-change-is-public-within-one-hour|QR-006]]).

**Scope.** in: the public page, login, editing the own profile, hiding and deleting · out: [[DT-020-training-date|training dates]], maintained in [[DT-026-diwan|DIWAN]], and until DIWAN goes live in a service of their own ([[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]]).

**Launch.** Self-service comes after launch, first with [[RDM-002-first-version-of-the-provider-profile-self-service|RDM-002]] and completely with [[RDM-004-complete-provider-profile-self-service|RDM-004]]. Until then, the [[STK-007-editorial-team|editorial team]] or the [[STK-008-operator|operator]] enters the profiles.

## Hierarchy

- **Parent:** none.
- **Children:** projected from the `parent:` backlinks.

> [!note] Open points
> None.
