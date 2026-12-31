---
id: QR-009
type: quality-requirement
title: Every profile change is traceable
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-044-profile-repository]]", "[[DR-006-publish-profile-changes-without-review]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[FR-014-manage-provider-accounts]]", "[[STK-008-operator]]", "[[DT-053-organisation-profile-app]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]", "[[FR-061-maintain-every-organisation-s-profile]]"]
tags: [quality-requirement, profile]
dimensions: [secure, operable]
priority: should
testable: true
---

# Every profile change is traceable

**Q42 dimensions.** Secure (accountability), operable.

**Scenario (Q42 quality scenario).** > follows [[Q42]]

- **Source.** The [[STK-008-operator|operator]].
- **Stimulus.** Wants to know who changed a profile, when and what, for example after inappropriate content appeared on a provider page.
- **Environment.** Normal operation, no review before publication ([[DR-006-publish-profile-changes-without-review|DR-006]]).
- **Response.** Every change shows the account that made it (its LDAP user ID, not a name or email address), the time, and the old and new values. The operator and the editorial team can revert it ([[FR-061-maintain-every-organisation-s-profile|FR-061]]).
- **Measure.** 100 % of changes, from the [[DT-053-organisation-profile-app|organisation profile app]] and from the LDAP copy job, are recorded in the app's change log with account and time. The operator reverts a change in 10 minutes or less.

**Applies to.** [[FR-014-manage-provider-accounts|FR-014]], [[FR-061-maintain-every-organisation-s-profile|FR-061]]
**Tensions.** Deleting a profile on request may require removing it from the change log.
