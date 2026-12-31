---
id: DR-005
type: decision-record
title: Split profile data between LDAP and atrium
status: deprecated
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-036-social-media-links-on-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[EIF-002-isaqb-ldap-directory]]", "[[DT-029-admin-apps]]", "[[DT-044-profile-repository]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[ISS-035-what-can-people-change-under-master-data-self-service]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-17
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]"]
amends: []
superseded-by: ["[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]"]
---

# Split profile data between LDAP and atrium

> follows [[MADR]]

> [!note] Replaced by [[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]].

## Context and Problem Statement

Every [[DT-016-training-provider|training provider]] and [[STK-014-academic-partner|academic partner]] has an entry in iSAQB's [[EIF-002-isaqb-ldap-directory|LDAP directory]] for its login ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]). The entry already holds the organisation's name, its postal address and descriptions, in as many languages as needed. The profile needs more: logo, website, contact data, training formats. Which system owns which field?

## Decision Drivers

- Organisation data that iSAQB already keeps in LDAP should not be kept twice.
- The [[DT-029-admin-apps|admin app]] should need no write access to LDAP.
- The non-public contact person of an organisation must not end up in a store that others can read.

## Considered Options

1. LDAP owns every field, and the admin app writes changes back to LDAP.
2. LDAP fills in a new profile once; from then on atrium owns every field.
3. Split per field: LDAP owns name, postal address and descriptions; atrium owns the rest.

## Decision Outcome

Chosen option: **3, split per field**, because the organisation's master data stays in one place, and the admin app only reads LDAP.

- **From LDAP, read-only in atrium:** name, postal address (country and city taken from it), descriptions in all languages. The operator changes them in LDAP ([[FR-026-copy-ldap-data-into-the-profiles|FR-026]]).
- **In atrium, edited by the provider:** logo and its alternative text, website, public contact email, phone, social media links, training formats ([[FR-012-edit-the-own-provider-profile|FR-012]]). For academic partners: logo and its alternative text, website, geo-coordinates, CPSA curricula taught, social media links, short description ([[FR-025-edit-the-own-academic-partner-profile|FR-025]]).
- **The contact person** for iSAQB is the LDAP account. atrium stores no personal contact data.
- How LDAP holds descriptions in several languages: [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]]. Where a provider's accredited CPSA trainings come from: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].

### Consequences

- Good: name, address and descriptions are the same in every iSAQB system that reads LDAP.
- Good: the admin app needs read access to LDAP only.
- Bad: a provider cannot change its own description in the admin app; it asks the operator.
- Neutral: a job copies the LDAP fields into the profiles ([[FR-026-copy-ldap-data-into-the-profiles|FR-026]]).

## More Information

Decided in the opening round of [[SRC-034-provider-and-academic-partner-profile-self-service#Decisions in the opening round|SRC-034]].
