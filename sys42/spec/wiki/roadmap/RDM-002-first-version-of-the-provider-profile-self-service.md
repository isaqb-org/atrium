---
id: RDM-002
type: roadmap-entry
title: First version of the provider profile self-service
status: draft
created: 2026-12-22
updated: 2026-12-31
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-057-rules-for-uploaded-logos]]"]
related: ["[[FR-011-provider-profile-maintenance]]", "[[DT-029-admin-app]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[RDM-004-complete-provider-profile-self-service]]", "[[DR-006-publish-profile-changes-without-review]]", "[[FR-060-upload-a-logo]]"]
tags: [roadmap-entry]
kind: deliverable
release-key:
target-date: "2027-01-23"
responsible: "[[STK-012-product-owner]]"
targets:
  - { to: "[[FR-012-edit-the-own-provider-profile]]" }
  - { to: "[[FR-014-manage-provider-accounts]]" }
  - { to: "[[FR-060-upload-a-logo]]" }
uses: []
---

# First version of the provider profile self-service

**Deliverable.** A first working version of the [[DT-029-admin-app|admin app]] for training providers, 14 days after [[RDM-001-first-production-release-of-isaqb-org|the first production release]].

**Contains.**
- Providers log in and edit logo, website, contact details, social media links and training formats of their own profile ([[FR-012-edit-the-own-provider-profile|FR-012]]).
- The operator issues logins, hides a profile and reverts a change ([[FR-014-manage-provider-accounts|FR-014]]).
- The app checks and converts every uploaded logo ([[FR-060-upload-a-logo|FR-060]], [[SRC-057-rules-for-uploaded-logos#Closing round|SRC-057, Q3]]).

**Does not contain.** The preview of a logo, and restoring the previous one by the organisation itself, follow with [[RDM-004-complete-provider-profile-self-service|RDM-004]]. Name, address and descriptions stay as imported from the former site. The rest of these requirements and the copy from LDAP follow with [[RDM-004-complete-provider-profile-self-service|RDM-004]].
