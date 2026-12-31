---
id: RDM-004
type: roadmap-entry
title: Complete provider profile self-service
status: draft
created: 2026-12-22
updated: 2026-12-31
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-057-rules-for-uploaded-logos]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[FR-011-provider-profile-maintenance]]", "[[RDM-002-first-version-of-the-provider-profile-self-service]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[EIF-002-isaqb-ldap-directory]]", "[[FR-060-upload-a-logo]]", "[[FR-063-send-profile-changes-to-ldap]]", "[[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how]]", "[[FR-061-maintain-every-organisation-s-profile]]"]
tags: [roadmap-entry]
kind: deliverable
release-key:
target-date:
responsible:
targets:
  - { to: "[[FR-012-edit-the-own-provider-profile]]" }
  - { to: "[[FR-014-manage-provider-accounts]]" }
  - { to: "[[FR-060-upload-a-logo]]" }
  - { to: "[[FR-061-maintain-every-organisation-s-profile]]" }
  - { to: "[[FR-026-copy-ldap-data-into-the-profiles]]" }
  - { to: "[[FR-063-send-profile-changes-to-ldap]]" }
uses: []
---

# Complete provider profile self-service

**Deliverable.** What [[RDM-002-first-version-of-the-provider-profile-self-service|the first version]] leaves out:

- the scheduled copy of name, postal address and descriptions from LDAP ([[FR-026-copy-ldap-data-into-the-profiles|FR-026]]), which needs an answer to [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]]
- editing postal address and descriptions, and sending the changes to LDAP ([[FR-063-send-profile-changes-to-ldap|FR-063]]), which needs an answer to [[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how|ISS-047]]
- the weekly email to the operator about changed profiles, and the rest of [[FR-012-edit-the-own-provider-profile|FR-012]] and [[FR-014-manage-provider-accounts|FR-014]]
- restoring an earlier profile or logo by the organisation itself ([[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-060-upload-a-logo|FR-060]], [[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q3]])
- deleting a profile ([[FR-061-maintain-every-organisation-s-profile|FR-061]], [[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q2]])
