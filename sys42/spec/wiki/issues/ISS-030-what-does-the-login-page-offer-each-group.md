---
id: ISS-030
type: issue
title: What does the login page offer each group?
status: open
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]"]
related: ["[[RDM-001-first-production-release-of-isaqb-org]]", "[[RDM-002-first-version-of-the-provider-profile-self-service]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[EIF-008-keycloak]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DT-029-admin-app]]", "[[STK-001-training-provider]]", "[[STK-003-member]]", "[[STK-011-executive-board]]", "[[STK-014-academic-partner]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: null
---

# What does the login page offer each group?

**What's unresolved.** After the login through Keycloak, people see the options their rights in LDAP allow, for example as training provider, member, board member or academic partner. Which options each group gets is not defined, nor what someone with several roles or none sees.

**Affects.** [[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]], [[EIF-008-keycloak|EIF-008]], [[DT-029-admin-app|DT-029]], [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-025-edit-the-own-academic-partner-profile|FR-025]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]]

**Context / evidence.** The entry "Login" is in the hamburger menu of the top navigation. The self-service for training dates needs the login page first ([atrium#52](https://github.com/isaqb-org/atrium/issues/52)). No requirement describes options for members or board members. GitHub: [isaqb-org/atrium issue 58](https://github.com/isaqb-org/atrium/issues/58).

**Options.**
1. Start with training providers and add a group when its first option exists (recommended by the agent). Everyone else sees that there is nothing for them yet.
2. Define the options of all groups first. A complete picture, but the login page then hardly makes the first release.

**Resolution.** —
