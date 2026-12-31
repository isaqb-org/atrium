---
id: RDM-004
type: roadmap-entry
title: Complete provider profile self-service
status: draft
created: 2026-12-22
updated: 2026-12-31
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-057-rules-for-uploaded-logos]]"]
related: ["[[FR-011-provider-profile-maintenance]]", "[[RDM-002-first-version-of-the-provider-profile-self-service]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[EIF-002-isaqb-ldap-directory]]", "[[FR-060-upload-a-logo]]"]
tags: [roadmap-entry]
kind: deliverable
release-key:
target-date:
responsible:
targets:
  - { to: "[[FR-012-edit-the-own-provider-profile]]" }
  - { to: "[[FR-014-manage-provider-accounts]]" }
  - { to: "[[FR-060-upload-a-logo]]" }
  - { to: "[[FR-026-copy-ldap-data-into-the-profiles]]" }
uses: []
---

# Complete provider profile self-service

**Deliverable.** What [[RDM-002-first-version-of-the-provider-profile-self-service|the first version]] leaves out:

- the scheduled copy of name, postal address and descriptions from LDAP ([[FR-026-copy-ldap-data-into-the-profiles|FR-026]]), which needs an answer to [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]]
- the weekly email to the operator about changed profiles, and the rest of [[FR-012-edit-the-own-provider-profile|FR-012]] and [[FR-014-manage-provider-accounts|FR-014]]
- the preview of a logo, and restoring the previous one by the organisation itself ([[FR-060-upload-a-logo|FR-060]], [[SRC-057-rules-for-uploaded-logos#Closing round|SRC-057, Q3]])
