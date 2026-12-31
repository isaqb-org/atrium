---
id: ISS-035
type: issue
title: What can people change under master data self-service?
status: resolved
created: 2026-12-23
updated: 2026-12-31
sources: ["[[SRC-038-login-on-the-public-site]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[EIF-002-isaqb-ldap-directory]]", "[[STK-008-operator]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[DT-053-organisation-profile-app]]", "[[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how]]"]
tags: [issue]
severity: minor
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: 2026-12-31
---

# What can people change under master data self-service?

**What's unresolved.** The page after the login shows a tile "Master data self-service" ([[FR-033-show-the-services-an-account-may-use|FR-033]]). What can training providers and academic partners do there with their name, postal address and descriptions?

**Affects.** [[FR-033-show-the-services-an-account-may-use|FR-033]], [[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]], [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-025-edit-the-own-academic-partner-profile|FR-025]], [[FR-026-copy-ldap-data-into-the-profiles|FR-026]]

**Context / evidence.** [[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]] keeps these fields in the [[EIF-002-isaqb-ldap-directory|LDAP directory]], read-only in atrium: the [[STK-008-operator|operator]] changes them. It stays valid until this Issue is decided ([[SRC-038-login-on-the-public-site#Decisions in the opening round|SRC-038]]).

**Options.**
1. People see their master data and request a change, and the operator makes it in LDAP: DR-005 stays valid.
2. People change the data themselves and atrium writes it to LDAP: replaces part of DR-005 and needs write access to LDAP.
3. No such service: the tile goes.

**Resolution.** Option 2: people change postal address and descriptions themselves, and atrium sends the changes to LDAP. The name is changed in LDAP only ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]]). They do this in the [[DT-053-organisation-profile-app|organisation profile app]], so the separate tile goes ([[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q7]]). Whether and how the app may write to LDAP is a question of its own: [[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how|ISS-047]].
