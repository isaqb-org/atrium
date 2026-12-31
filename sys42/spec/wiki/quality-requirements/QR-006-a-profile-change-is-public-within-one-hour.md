---
id: QR-006
type: quality-requirement
title: A profile change is public within one hour
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-044-members-page]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DR-006-publish-profile-changes-without-review]]", "[[DT-044-profile-repository]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[FR-044-edit-the-own-member-profile]]", "[[FR-045-leave-the-members-page]]"]
tags: [quality-requirement, profile]
dimensions: [usable]
priority: should
testable: true
---

# A profile change is public within one hour

**Q42 dimensions.** Usable.

**Scenario (Q42 quality scenario).** > follows [[Q42]]

- **Source.** A training provider, academic partner or member.
- **Stimulus.** Publishes a valid change to its profile in one of the [[DT-029-admin-apps|admin apps]].
- **Environment.** Normal operation.
- **Response.** The change appears on the public site without review ([[DR-006-publish-profile-changes-without-review|DR-006]]); the app says when to expect it.
- **Measure.** At most 60 minutes from publishing to the change being visible on the public site, measured on every change.

**Applies to.** [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-025-edit-the-own-academic-partner-profile|FR-025]], [[FR-044-edit-the-own-member-profile|FR-044]], [[FR-045-leave-the-members-page|FR-045]]. Changes made in LDAP follow [[FR-026-copy-ldap-data-into-the-profiles|FR-026]] (24 hours).
**Tensions.** [[QR-008-profile-data-never-breaks-the-site-build|QR-008]]: checks in the build add to the time.
