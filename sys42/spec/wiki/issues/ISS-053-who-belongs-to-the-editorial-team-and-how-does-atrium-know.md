---
id: ISS-053
type: issue
title: Who belongs to the editorial team, and how does atrium know?
status: open
created: 2027-01-01
updated: 2027-01-01
sources: ["[[SRC-071-events-page]]"]
related: ["[[STK-007-editorial-team]]", "[[EIF-002-isaqb-ldap-directory]]", "[[EIF-008-keycloak]]", "[[ISS-045-how-does-a-personal-login-identify-roles-and-organisations]]", "[[FR-061-maintain-every-organisation-s-profile]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[FR-073-show-upcoming-and-past-events]]", "[[STK-012-product-owner]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: null
---

# Who belongs to the editorial team, and how does atrium know?

**What's unresolved.** The [[STK-007-editorial-team|editorial team]] has tasks and rights in many requirements, but its members are not defined. Who belongs to it, who adds and removes members, and how do the site and the [[DT-029-admin-apps|admin apps]] recognise them?

**Affects.** [[STK-007-editorial-team|STK-007]], [[FR-061-maintain-every-organisation-s-profile|FR-061]], [[FR-033-show-the-services-an-account-may-use|FR-033]], [[FR-073-show-upcoming-and-past-events|FR-073]]

**Context / evidence.** The product owner assumes an entity in the [[EIF-002-isaqb-ldap-directory|LDAP directory]], with employees of the [[DT-003-isaqb-gmbh|iSAQB GmbH]], atrium's [[STK-012-product-owner|product owners]] and others ([[SRC-071-events-page#Decisions in the opening round|SRC-071]]). [[EIF-008-keycloak|Keycloak]] passes the groups of an account on at login. [[ISS-045-how-does-a-personal-login-identify-roles-and-organisations|ISS-045]] asks the same for all roles. Forgejo: [isaqb.org-site issue 101](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/101).

**Options.**
1. One LDAP group for all tasks of the team (recommended by the agent). Simple, but every member may change every organisation's profile.
2. One LDAP group for content and another for the profiles of organisations. Fewer rights per person, but two lists to maintain.

**Resolution.** —
