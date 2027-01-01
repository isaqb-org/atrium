---
id: DT-053
type: domain-term
title: organisation profile app
status: draft
created: 2026-12-31
updated: 2027-01-01
sources: ["[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-029-admin-apps]]", "[[DT-016-training-provider]]", "[[STK-014-academic-partner]]", "[[STK-007-editorial-team]]", "[[DR-011-separate-the-apps-for-organisation-and-member-profiles]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DT-046-member-profile]]", "[[DT-030-provider-page]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]"]
tags: ["domain-term", "atrium"]
aliases: ["profile app", "Organisation data maintenance"]
translations: {}
bounded-context: atrium
agreed: false
stereotype:
---

# organisation profile app

**Definition.** The [[DT-029-admin-apps|admin app]] in which [[DT-016-training-provider|training providers]] and [[STK-014-academic-partner|academic partners]] maintain the public profile of their organisation.

**In context.** Its users see it as "Organisation data maintenance". An application of its own, with its own repository, database and deployment ([[DR-011-separate-the-apps-for-organisation-and-member-profiles|DR-011]], [[DR-012-keep-organisation-profiles-in-sqlite|DR-012]]). The [[STK-007-editorial-team|editorial team]] can maintain every profile in it ([[FR-061-maintain-every-organisation-s-profile|FR-061]]). It gives the site build an export of the published profiles. It exchanges name, address and descriptions with the [[EIF-002-isaqb-ldap-directory|LDAP directory]] ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]]).

**Distinguish from.** The member app, planned for later: holds [[DT-046-member-profile|member profiles]], which are about people, not organisations. [[DT-030-provider-page|Provider page]]: public, shows a profile but does not change it.
