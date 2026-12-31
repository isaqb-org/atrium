---
id: FR-026
type: functional-requirement
title: Copy LDAP data into the profiles
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[EIF-002-isaqb-ldap-directory]]", "[[DT-044-profile-repository]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[STK-008-operator]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[QR-005-the-public-site-works-without-the-admin-app]]", "[[DT-053-organisation-profile-app]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[STK-007-editorial-team]]", "[[FR-063-send-profile-changes-to-ldap]]", "[[ISS-048-does-ldap-hold-website-contact-data-and-logo-of-an-organisat]]", "[[FR-061-maintain-every-organisation-s-profile]]"]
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

- **Given** an organisation's name, postal address and descriptions in the [[EIF-002-isaqb-ldap-directory|LDAP directory]] **then** a scheduled job copies them into its profile in the [[DT-053-organisation-profile-app|organisation profile app]], without review ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]]).
- **Given** LDAP also holds website, public email, phone or logo **then** the same applies to them ([[ISS-048-does-ldap-hold-website-contact-data-and-logo-of-an-organisat|ISS-048]], [[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q8]]).
- **Given** iSAQB changes one of these fields in LDAP **then** the change is public within 24 hours.
- **Given** the job finds no change **then** it changes nothing and starts no site build.
- **Given** the organisation changed the same field in the app to another value **then** the job does not overwrite it, and the [[STK-007-editorial-team|editorial team]] decides ([[FR-063-send-profile-changes-to-ldap|FR-063]]).
- **Given** an entry is missing in LDAP **then** its profile stays.
- **Given** a profile was deleted in the app **then** the job does not bring it back ([[FR-061-maintain-every-organisation-s-profile|FR-061]]).
- **Given** LDAP cannot be reached **then** the profiles keep their last copied values, and the public site is unaffected ([[QR-005-the-public-site-works-without-the-admin-app|QR-005]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - How LDAP holds descriptions in several languages: [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]].
> - Which other fields LDAP holds: [[ISS-048-does-ldap-hold-website-contact-data-and-logo-of-an-organisat|ISS-048]].
> - Whether accredited CPSA trainings come from LDAP too: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].
