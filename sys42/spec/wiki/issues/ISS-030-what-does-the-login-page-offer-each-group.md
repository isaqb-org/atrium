---
id: ISS-030
type: issue
title: What does the login page offer each group?
status: open
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]"]
related: ["[[RDM-001-first-production-release-of-isaqb-org]]", "[[RDM-002-first-version-of-the-provider-profile-self-service]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[EIF-008-keycloak]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DT-029-admin-app]]", "[[STK-001-training-provider]]", "[[STK-003-member]]", "[[STK-011-executive-board]]", "[[STK-014-academic-partner]]", "[[FR-032-log-in-from-every-page]]", "[[FR-033-show-the-services-an-account-may-use]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: null
---

# What does the login page offer each group?

**What's unresolved.** [[FR-033-show-the-services-an-account-may-use|FR-033]] names the services and the groups they are for, and an account with several roles sees the tiles of all of them. Two points are open: which services [[STK-003-member|members]] get, and what an account sees that no service is meant for.

**Affects.** [[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]], [[EIF-008-keycloak|EIF-008]], [[DT-029-admin-app|DT-029]], [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-025-edit-the-own-academic-partner-profile|FR-025]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]]

**Context / evidence.** Narrowed after the login was captured (decided by the human on 2026-12-23). The self-service for training dates needs the login page first ([atrium#52](https://github.com/isaqb-org/atrium/issues/52)). No requirement describes a service for members. GitHub: [isaqb-org/atrium issue 58](https://github.com/isaqb-org/atrium/issues/58).

**Options.**
1. Add the members' services when the first one is defined (recommended by the agent). Until then, an account without a service sees a sentence that there is nothing for it yet, and a link to the contact page.
2. Define the members' services before the first release. A complete picture, but it can delay the login page.

**Resolution.** —
