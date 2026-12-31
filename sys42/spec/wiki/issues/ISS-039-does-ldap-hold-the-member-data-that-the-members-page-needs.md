---
id: ISS-039
type: issue
title: Does LDAP hold the member data that the members page needs?
status: open
created: 2026-12-24
updated: 2026-12-26
sources: ["[[SRC-044-members-page]]"]
related: ["[[FR-041-members-page-and-member-self-service]]", "[[EIF-002-isaqb-ldap-directory]]", "[[STK-009-is-wg]]", "[[DT-004-member]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: agent
owner: "[[STK-009-is-wg]]"
resolved: null
---

# Does LDAP hold the member data that the members page needs?

**What's unresolved.** The members page needs each member's name, member status, roles in iSAQB bodies and accreditations as [[DT-017-trainer|trainer]]. Which of these does the [[EIF-002-isaqb-ldap-directory|LDAP directory]] hold, and does every [[DT-004-member|member]] have an account there?

**Affects.** [[FR-041-members-page-and-member-self-service|FR-041]], [[FR-042-show-the-public-members-page|FR-042]], [[FR-043-filter-the-members-by-body-and-training|FR-043]], [[FR-044-edit-the-own-member-profile|FR-044]], [[FR-045-leave-the-members-page|FR-045]], [[EIF-002-isaqb-ldap-directory|EIF-002]]

**Context / evidence.** [[EIF-002-isaqb-ldap-directory|EIF-002]] says that LDAP records accreditations per trainer. For member status and roles in bodies, no source says so. Without the status, atrium cannot decide who is listed. Without an account, a member cannot edit the entry ([[SRC-044-members-page#Closing round|SRC-044, Q1]]). GitHub: [isaqb-org/atrium issue 94](https://github.com/isaqb-org/atrium/issues/94).

**Options.**
1. LDAP holds all of it, or iSAQB adds what is missing: atrium reads one source.
2. The missing data comes from another list, such as the office's list of members: a second source to connect and keep in step.

**Resolution.** —
