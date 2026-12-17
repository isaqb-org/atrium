---
id: QR-005
type: quality-requirement
title: The public site works without the admin app
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]"]
related: ["[[DT-029-admin-app]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[FR-015-show-the-public-provider-page]]", "[[FR-026-copy-ldap-data-into-the-profiles]]"]
tags: [quality-requirement, profile]
dimensions: [reliable]
priority: should
testable: true
---

# The public site works without the admin app

**Q42 dimensions.** Reliable.

**Scenario (Q42 quality scenario).** > follows [[Q42]]

- **Source.** The [[DT-029-admin-app|admin app]], Keycloak or the [[EIF-002-isaqb-ldap-directory|LDAP directory]].
- **Stimulus.** Fails, or is switched off for maintenance.
- **Environment.** Any time.
- **Response.** The public site, provider pages included, stays fully available with the last published profile data. Only self-service stops.
- **Measure.** With the admin app, Keycloak and LDAP switched off, a site build succeeds and the public site's end-to-end tests pass unchanged.

**Applies to.** [[FR-015-show-the-public-provider-page|FR-015]], [[FR-026-copy-ldap-data-into-the-profiles|FR-026]]
**Tensions.** —
