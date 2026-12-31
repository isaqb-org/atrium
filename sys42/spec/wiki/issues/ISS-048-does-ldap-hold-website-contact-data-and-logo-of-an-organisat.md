---
id: ISS-048
type: issue
title: Does LDAP hold website, contact data and logo of an organisation?
status: open
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[DT-053-organisation-profile-app]]", "[[EIF-002-isaqb-ldap-directory]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[FR-063-send-profile-changes-to-ldap]]", "[[STK-009-is-wg]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: agent
owner: "[[STK-009-is-wg]]"
resolved: null
---

# Does LDAP hold website, contact data and logo of an organisation?

**What's unresolved.** The product owner assumes that the [[EIF-002-isaqb-ldap-directory|LDAP directory]] also holds an organisation's website, public email, phone and logo. Which of them does it hold, for training providers and for academic partners?

**Affects.** [[FR-026-copy-ldap-data-into-the-profiles|FR-026]], [[FR-063-send-profile-changes-to-ldap|FR-063]], [[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]], [[EIF-002-isaqb-ldap-directory|EIF-002]]

**Context / evidence.** GerritB names only name, description and postal address as data that can be read from LDAP. GitHub: [isaqb-org/atrium issue](https://github.com/isaqb-org/atrium/issues/21). Until this is settled, the [[DT-053-organisation-profile-app|organisation profile app]] is the only place where these fields are changed ([[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q8]]).

**Options.**
1. LDAP holds some or all of them: they are exchanged like postal address and descriptions.
2. LDAP holds none of them: they stay in the app only.

**Resolution.** —
