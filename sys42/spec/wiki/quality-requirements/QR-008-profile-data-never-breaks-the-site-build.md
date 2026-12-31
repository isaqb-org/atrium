---
id: QR-008
type: quality-requirement
title: Profile data never breaks the site build
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-044-profile-repository]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[DR-006-publish-profile-changes-without-review]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[FR-060-upload-a-logo]]", "[[DT-053-organisation-profile-app]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]"]
tags: [quality-requirement, profile]
dimensions: [reliable, maintainable]
priority: should
testable: true
---

# Profile data never breaks the site build

**Q42 dimensions.** Reliable, maintainable.

**Scenario (Q42 quality scenario).** > follows [[Q42]]

- **Source.** A training provider, an academic partner or the job that copies LDAP data ([[FR-026-copy-ldap-data-into-the-profiles|FR-026]]).
- **Stimulus.** Delivers profile data that breaks a rule, for example a logo that is too large or a website address that is not a URL.
- **Environment.** Normal operation, no review ([[DR-006-publish-profile-changes-without-review|DR-006]]).
- **Response.** The [[DT-053-organisation-profile-app|organisation profile app]] refuses the value and names the rule. Data that breaks a rule never reaches the export of published profiles, so the site build never fails because of profile data.
- **Measure.** The app and the site build use one shared definition of the rules. An automated test with one invalid profile per rule passes: each is refused before publication, and the site build succeeds.

**Applies to.** [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-025-edit-the-own-academic-partner-profile|FR-025]], [[FR-060-upload-a-logo|FR-060]], [[FR-026-copy-ldap-data-into-the-profiles|FR-026]]
**Tensions.** [[QR-006-a-profile-change-is-public-within-one-hour|QR-006]].
