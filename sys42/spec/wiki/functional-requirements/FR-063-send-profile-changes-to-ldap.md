---
id: FR-063
type: functional-requirement
title: Send profile changes to LDAP
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[EIF-002-isaqb-ldap-directory]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[DT-053-organisation-profile-app]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[STK-001-training-provider]]", "[[STK-014-academic-partner]]", "[[STK-007-editorial-team]]", "[[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[ISS-048-does-ldap-hold-website-contact-data-and-logo-of-an-organisat]]"]
tags: [functional-requirement, provider-profile, academic-partner-profile]
stereotype: agile
level: story
parent: ["[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]"]
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Send profile changes to LDAP

## Story

As a [[STK-001-training-provider|training provider]] or [[STK-014-academic-partner|academic partner]] I want **iSAQB's directory to take over the address and descriptions I change in my profile**, so that **I need not report the same change twice**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I publish a change to the postal address or a description **then** it also reaches the [[EIF-002-isaqb-ldap-directory|LDAP directory]] ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]]).
- **Given** LDAP also holds website, public email, phone or logo **then** the same applies to them ([[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q8]]).
- **Given** LDAP cannot be reached **then** my change is published anyway, waits, and is delivered later ([[QR-005-the-public-site-works-without-the-admin-app|QR-005]]).
- **Given** both sides changed the same field to different values **then** neither is overwritten. The [[STK-007-editorial-team|editorial team]] sees both and decides.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - Whether the app may write to LDAP, and by which route: [[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how|ISS-047]].
> - Which other fields LDAP holds: [[ISS-048-does-ldap-hold-website-contact-data-and-logo-of-an-organisat|ISS-048]].
> - How LDAP holds descriptions in several languages: [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]].
