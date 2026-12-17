---
id: QR-004
type: quality-requirement
title: Every account reaches only its own profile
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]"]
related: ["[[DT-029-admin-app]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]"]
tags: [quality-requirement, profile]
dimensions: [secure]
priority: must
testable: true
---

# Every account reaches only its own profile

**Q42 dimensions.** Secure.

**Scenario (Q42 quality scenario).** > follows [[Q42]]

- **Source.** Someone logged in to the [[DT-029-admin-app|admin app]] with a valid account of a training provider or academic partner.
- **Stimulus.** Tries to read or change the profile of another organisation, for example by changing an identifier in an address or a request.
- **Environment.** Normal operation.
- **Response.** The admin app refuses, changes nothing and shows no data of the other profile.
- **Measure.** For every operation of the admin app (create, read, update, request deletion) and both kinds of account, an automated test against another organisation's profile is refused: 100 % of the tests pass.

**Applies to.** [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-025-edit-the-own-academic-partner-profile|FR-025]]
**Tensions.** —
