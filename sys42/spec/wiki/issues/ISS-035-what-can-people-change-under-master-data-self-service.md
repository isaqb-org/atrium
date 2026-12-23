---
id: ISS-035
type: issue
title: What can people change under master data self-service?
status: open
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-038-login-on-the-public-site]]"]
related: ["[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[EIF-002-isaqb-ldap-directory]]", "[[STK-008-operator]]"]
tags: [issue]
severity: minor
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: null
---

# What can people change under master data self-service?

**What's unresolved.** The page after the login shows a tile "Master data self-service" ([[FR-033-show-the-services-an-account-may-use|FR-033]]). What can training providers and academic partners do there with their name, postal address and descriptions?

**Affects.** [[FR-033-show-the-services-an-account-may-use|FR-033]], [[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]], [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-025-edit-the-own-academic-partner-profile|FR-025]], [[FR-026-copy-ldap-data-into-the-profiles|FR-026]]

**Context / evidence.** [[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]] keeps these fields in the [[EIF-002-isaqb-ldap-directory|LDAP directory]], read-only in atrium: the [[STK-008-operator|operator]] changes them. It stays valid until this Issue is decided ([[SRC-038-login-on-the-public-site#Decisions in the opening round|SRC-038]]).

**Options.**
1. People see their master data and request a change, and the operator makes it in LDAP: DR-005 stays valid.
2. People change the data themselves and atrium writes it to LDAP: replaces part of DR-005 and needs write access to LDAP.
3. No such service: the tile goes.

**Resolution.** —
