---
id: QR-004
type: quality-requirement
title: Every account reaches only its own profile
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-044-members-page]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-029-admin-apps]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[FR-044-edit-the-own-member-profile]]", "[[STK-007-editorial-team]]", "[[STK-008-operator]]", "[[FR-061-maintain-every-organisation-s-profile]]"]
tags: [quality-requirement, profile]
dimensions: [secure]
priority: must
testable: true
---

# Every account reaches only its own profile

**Q42 dimensions.** Secure.

**Scenario (Q42 quality scenario).** > follows [[Q42]]

- **Source.** Someone logged in to one of the [[DT-029-admin-apps|admin apps]] with a valid account of a training provider, academic partner or member.
- **Stimulus.** Tries to read or change the profile of another organisation or member, for example by changing an identifier in an address or a request.
- **Environment.** Normal operation.
- **Response.** The app refuses, changes nothing and shows no data of the other profile.
- **Measure.** For every operation of the admin apps (create, read, update, request deletion) and every kind of account, an automated test against another profile is refused: 100 % of the tests pass.

**Exception.** The [[STK-007-editorial-team|editorial team]] and the [[STK-008-operator|operator]] reach the profiles of all organisations ([[FR-061-maintain-every-organisation-s-profile|FR-061]]).

**Applies to.** [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-025-edit-the-own-academic-partner-profile|FR-025]], [[FR-044-edit-the-own-member-profile|FR-044]]
**Tensions.** —
