---
id: FR-024
type: functional-requirement
title: Academic-partner profile maintenance
status: draft
created: 2026-12-17
updated: 2027-01-01
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-036-social-media-links-on-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-058-self-service-for-organisation-profiles]]", "[[SRC-069-partners-page]]"]
related: ["[[STK-014-academic-partner]]", "[[DT-029-admin-apps]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-014-manage-provider-accounts]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-006-publish-profile-changes-without-review]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[FR-032-log-in-from-every-page]]", "[[DT-053-organisation-profile-app]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[FR-061-maintain-every-organisation-s-profile]]", "[[FR-062-take-over-the-existing-profiles]]", "[[FR-063-send-profile-changes-to-ldap]]", "[[FR-070-show-the-list-of-academic-partners]]", "[[FR-071-show-the-public-academic-partner-page]]"]
tags: [functional-requirement, academic-partner-profile]
stereotype: agile
level: feature
parent: []
building-blocks: []
priority: Should
lane: platform
order: 5
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Academic-partner profile maintenance

## Story

As an [[STK-014-academic-partner|academic partner]] I want **to keep my own profile on atrium up to date**, so that **students and prospects find correct information about my CPSA courses**.

**PROBLEM / GOAL**

Academic partners appear on atrium separately from training providers. Today an academic partner is only a card on a list, and iSAQB maintains it. Academic partners maintain their profile themselves, under the same rules as training providers ([[FR-011-provider-profile-maintenance|FR-011]]).

**Requirements in short.**
- iSAQB changes the name, in LDAP only. Postal address and description are kept in step with LDAP ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]], [[FR-026-copy-ldap-data-into-the-profiles|FR-026]], [[FR-063-send-profile-changes-to-ldap|FR-063]]).
- The partner edits postal address, logo, website, geo-coordinates, the CPSA curricula taught, social media links and a short description ([[FR-025-edit-the-own-academic-partner-profile|FR-025]]).
- Changes are published without review ([[DR-006-publish-profile-changes-without-review|DR-006]]).
- The operator issues logins, is notified of changes and deletes profiles, as for training providers ([[FR-014-manage-provider-accounts|FR-014]]). The editorial team can maintain every profile ([[FR-061-maintain-every-organisation-s-profile|FR-061]]).
- Login uses Keycloak with LDAP ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]).

**Success metric(s).**

At launch, 100 % of today's academic partners have a profile with name, logo, country, city and website, whoever entered it.

**Scope.** in: login, creating and editing the own profile, requesting deletion, the public list ([[FR-070-show-the-list-of-academic-partners|FR-070]]) and the public page of each partner ([[FR-071-show-the-public-academic-partner-page|FR-071]]) · out: a map of the academic partners, which may follow later ([[SRC-069-partners-page#Decisions in the opening round|SRC-069]]).

## Hierarchy

- **Parent:** none.
- **Children:** projected from the `parent:` backlinks.

> [!note] Open points
> None.
