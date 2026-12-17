---
id: ISS-024
type: issue
title: How does LDAP hold descriptions in several languages?
status: open
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]"]
related: ["[[EIF-002-isaqb-ldap-directory]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-015-show-the-public-provider-page]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[GOAL-005-multilingual-platform]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: agent
owner: "[[STK-009-is-wg]]"
resolved: null
---

# How does LDAP hold descriptions in several languages?

**What's unresolved.** Descriptions come from LDAP in every language ([[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]]). LDAP can hold as many descriptions as needed, but it is not known how the language of each is marked, and which languages today's entries hold.

**Affects.** [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-015-show-the-public-provider-page|FR-015]], [[FR-026-copy-ldap-data-into-the-profiles|FR-026]], [[EIF-002-isaqb-ldap-directory|EIF-002]]

**Context / evidence.** In [[SRC-034-provider-and-academic-partner-profile-self-service|SRC-034]], GerritB states that LDAP can store as many descriptions as needed. [[GOAL-005-multilingual-platform|GOAL-005]] needs at least German and English per profile. GitHub: [isaqb-org/atrium issue](https://github.com/isaqb-org/atrium/issues/21).

**Options.**
1. Language tags on the attribute (`description;lang-de`, `description;lang-en`, RFC 3866): atrium reads the tag.
2. One attribute per language, defined in iSAQB's LDAP schema: atrium maps each to its language.
3. Several `description` values without tags: atrium cannot tell the languages apart. Ruled out unless the language is marked otherwise.

**Resolution.** —
