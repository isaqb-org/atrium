---
id: QR-005
type: quality-requirement
title: The public site works without the admin app
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-029-admin-apps]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[FR-015-show-the-public-provider-page]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]"]
tags: [quality-requirement, profile]
dimensions: [reliable]
priority: should
testable: true
---

# The public site works without the admin app

**Q42 dimensions.** Reliable.

**Scenario (Q42 quality scenario).** > follows [[Q42]]

- **Source.** One of the [[DT-029-admin-apps|admin apps]], Keycloak or the [[EIF-002-isaqb-ldap-directory|LDAP directory]].
- **Stimulus.** Fails, or is switched off for maintenance.
- **Environment.** Any time.
- **Response.** The public site, provider pages included, stays fully available with the last published profile data: the site build uses the last good export ([[DR-012-keep-organisation-profiles-in-sqlite|DR-012]]). Only self-service stops.
- **Measure.** With the admin apps, Keycloak and LDAP switched off, a site build succeeds and the public site's end-to-end tests pass unchanged.

**Applies to.** [[FR-015-show-the-public-provider-page|FR-015]], [[FR-026-copy-ldap-data-into-the-profiles|FR-026]]
**Tensions.** —
