---
id: DR-013
type: decision-record
title: Sync address and descriptions with LDAP in both directions
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]", "[[DT-053-organisation-profile-app]]", "[[EIF-002-isaqb-ldap-directory]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[FR-063-send-profile-changes-to-ldap]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[ISS-035-what-can-people-change-under-master-data-self-service]]", "[[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how]]", "[[ISS-048-does-ldap-hold-website-contact-data-and-logo-of-an-organisat]]", "[[FR-062-take-over-the-existing-profiles]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-31
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[QR-005-the-public-site-works-without-the-admin-app]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]"]
amends: []
superseded-by: []
---

# Sync address and descriptions with LDAP in both directions

> follows [[MADR]]

## Context and Problem Statement

An organisation's name, postal address and descriptions are in iSAQB's [[EIF-002-isaqb-ldap-directory|LDAP directory]]. [[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]] makes them read-only in atrium, so an organisation has to ask for every correction. Who may change these fields, and where?

## Decision Drivers

- Organisations correct their own data without asking iSAQB ([[FR-011-provider-profile-maintenance|FR-011]], [[FR-024-academic-partner-profile-maintenance|FR-024]]).
- The data is the same in every iSAQB system that reads LDAP.
- Editing and publishing go on when LDAP is down ([[QR-005-the-public-site-works-without-the-admin-app|QR-005]], [[QR-006-a-profile-change-is-public-within-one-hour|QR-006]]).
- A change of the LDAP schema must not spread through the app.

## Considered Options

1. The app only reads LDAP, and organisations ask for changes, as in [[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]].
2. Address and descriptions can be changed on both sides, the name in LDAP only.

## Decision Outcome

Chosen option: **2**, because organisations can then help themselves while LDAP stays correct for other systems.

| Field | Changed by | Where |
|---|---|---|
| Name | iSAQB only | LDAP |
| Postal address, descriptions | the organisation, the [[STK-007-editorial-team|editorial team]] | [[DT-053-organisation-profile-app|organisation profile app]] |
| | iSAQB | LDAP |
| Website, public email, phone, logo | as postal address and descriptions, if LDAP holds them ([[ISS-048-does-ldap-hold-website-contact-data-and-logo-of-an-organisat|ISS-048]]) | both |
| All other fields an organisation edits | the organisation, the editorial team | organisation profile app |

An **anti-corruption layer** inside the app translates between the two. Outside it, the app uses no LDAP names, so if LDAP changes, only this layer changes.

Whether the app may write to LDAP, and by which route, is open ([[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how|ISS-047]]). Until that is settled, address and descriptions stay read-only in the app. Website, public email, phone and logo can be edited there from the first version on. The first comparison with LDAP lists the differences ([[FR-062-take-over-the-existing-profiles|FR-062]]).

### Consequences

- Good: organisations correct address and descriptions themselves.
- Good: details of LDAP stay in one place.
- Bad: both sides can change the same field, so conflicts need a rule. Neither side is overwritten: the editorial team decides ([[FR-063-send-profile-changes-to-ldap|FR-063]]).
- Bad: the app needs write access to LDAP, or another route.
- Neutral: the contact person for iSAQB is still the LDAP account. The app stores no personal contact data.

## More Information

Replaces [[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]], decided in [[SRC-058-self-service-for-organisation-profiles#Decisions in the opening round|SRC-058]]. Still open: how LDAP marks the language of a description ([[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]]), and where a provider's accredited CPSA trainings come from ([[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]]).
