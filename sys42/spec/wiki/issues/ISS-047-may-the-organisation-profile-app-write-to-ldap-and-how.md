---
id: ISS-047
type: issue
title: May the organisation profile app write to LDAP, and how?
status: open
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DT-053-organisation-profile-app]]", "[[EIF-002-isaqb-ldap-directory]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-063-send-profile-changes-to-ldap]]", "[[RDM-004-complete-provider-profile-self-service]]", "[[STK-009-is-wg]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: agent
owner: "[[STK-009-is-wg]]"
resolved: null
---

# May the organisation profile app write to LDAP, and how?

**What's unresolved.** Organisations are to change their postal address and descriptions in the [[DT-053-organisation-profile-app|organisation profile app]], and these changes are to reach the [[EIF-002-isaqb-ldap-directory|LDAP directory]] ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]]). It is not known whether the app may write to LDAP, and by which route.

**Affects.** [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-025-edit-the-own-academic-partner-profile|FR-025]], [[FR-063-send-profile-changes-to-ldap|FR-063]], [[EIF-002-isaqb-ldap-directory|EIF-002]], [[RDM-004-complete-provider-profile-self-service|RDM-004]]

**Context / evidence.** [[SRC-058-self-service-for-organisation-profiles|SRC-058]] wants changes to flow both ways and leaves the interface to be defined together with GerritB. [[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]] had ruled out write access. The name is never written. GitHub: [isaqb-org/atrium issue](https://github.com/isaqb-org/atrium/issues/21).

**Options.**
1. The app writes to LDAP with a technical account that may change only the agreed attributes of the agreed entries: needs write access.
2. The app offers a list of changes, and a program on the LDAP side fetches them: no write access, but a second program to maintain.
3. The editorial team enters the changes in LDAP by hand: works at once, but only as an interim solution.

**Resolution.** —
