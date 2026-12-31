---
id: RDM-002
type: roadmap-entry
title: First version of the provider profile self-service
status: draft
created: 2026-12-22
updated: 2026-12-31
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-057-rules-for-uploaded-logos]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[FR-011-provider-profile-maintenance]]", "[[DT-029-admin-apps]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[RDM-004-complete-provider-profile-self-service]]", "[[DR-006-publish-profile-changes-without-review]]", "[[FR-060-upload-a-logo]]", "[[DT-053-organisation-profile-app]]", "[[FR-061-maintain-every-organisation-s-profile]]", "[[FR-062-take-over-the-existing-profiles]]", "[[STK-007-editorial-team]]", "[[RDM-005-academic-partner-profile-self-service]]"]
tags: [roadmap-entry]
kind: deliverable
release-key:
target-date: "2027-01-23"
responsible: "[[STK-012-product-owner]]"
targets:
  - { to: "[[FR-012-edit-the-own-provider-profile]]" }
  - { to: "[[FR-014-manage-provider-accounts]]" }
  - { to: "[[FR-060-upload-a-logo]]" }
  - { to: "[[FR-061-maintain-every-organisation-s-profile]]" }
  - { to: "[[FR-062-take-over-the-existing-profiles]]" }
uses: []
---

# First version of the provider profile self-service

**Deliverable.** A first working version of the [[DT-053-organisation-profile-app|organisation profile app]] for training providers, 14 days after [[RDM-001-first-production-release-of-isaqb-org|the first production release]].

**Contains.**
- Providers log in and edit logo, website, contact details, social media links and training formats of their own profile ([[FR-012-edit-the-own-provider-profile|FR-012]]).
- The operator issues logins, hides a profile and reverts a change ([[FR-014-manage-provider-accounts|FR-014]]).
- The app checks and converts every uploaded logo ([[FR-060-upload-a-logo|FR-060]], [[SRC-057-rules-for-uploaded-logos#Closing round|SRC-057, Q3]]).
- People see the whole profile, logo included, while they edit it, and choose when to publish ([[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q9]]).
- The existing profiles of training providers and academic partners are taken over ([[FR-062-take-over-the-existing-profiles|FR-062]]).
- The [[STK-007-editorial-team|editorial team]] changes, hides and restores every profile ([[FR-061-maintain-every-organisation-s-profile|FR-061]], [[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q2]]). It maintains those of academic partners until [[RDM-005-academic-partner-profile-self-service|RDM-005]] ([[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q1]]).

**Does not contain.** Restoring by the organisation itself and deleting a profile follow with [[RDM-004-complete-provider-profile-self-service|RDM-004]]. Name, address and descriptions stay as imported from the former site. The rest of these requirements and the copy from LDAP follow with [[RDM-004-complete-provider-profile-self-service|RDM-004]].
