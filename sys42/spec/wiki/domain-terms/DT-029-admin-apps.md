---
id: DT-029
type: domain-term
title: "admin apps"
status: draft
created: 2026-11-25
updated: 2026-12-31
sources: ["[[SRC-001-domain-terms]]", "[[SRC-022-provider-profile]]", "[[SRC-026-diwan-and-atrium-content-repository]]", "[[SRC-027-provider-profile-pages]]", "[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-044-members-page]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-027-atrium]]", "[[DT-016-training-provider]]", "[[DT-006-reviewer]]", "[[DT-030-provider-page]]", "[[DT-026-diwan]]", "[[ISS-004-provider-profiles-in-atrium-or-diwan]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-012-edit-the-own-provider-profile]]", "[[QR-003-every-core-task-by-keyboard-alone]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-006-publish-profile-changes-without-review]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[DT-044-profile-repository]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[FR-032-log-in-from-every-page]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[DT-046-member-profile]]", "[[FR-044-edit-the-own-member-profile]]", "[[DT-053-organisation-profile-app]]", "[[DR-011-separate-the-apps-for-organisation-and-member-profiles]]"]
tags: ["domain-term", "atrium"]
aliases: ["admin app", "provider app", "maintenance app"]
translations: {}
bounded-context: atrium
agreed: false
stereotype:
---

# admin apps

**Definition.** The non-public applications of [[DT-027-atrium|atrium]], behind a login ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]), where [[DT-016-training-provider|training providers]] maintain their profiles, [[STK-014-academic-partner|academic partners]] theirs, and [[STK-003-member|members]] their [[DT-046-member-profile|member profile]].

**In context.** There are two for profiles ([[DR-011-separate-the-apps-for-organisation-and-member-profiles|DR-011]]): the [[DT-053-organisation-profile-app|organisation profile app]] for providers and academic partners, and later one for members. Changes are published without review ([[DR-006-publish-profile-changes-without-review|DR-006]]). [[DT-020-training-date|Training dates]] are maintained in [[DT-026-diwan|DIWAN]], not here; until DIWAN goes live, atrium offers a service for them ([[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]]). Profiles of providers and academic partners stay in atrium ([[DR-003-keep-provider-and-academic-partner-profiles-in-atrium|DR-003]]).

**Distinguish from.** [[DT-028-training-finder|Training finder]] and the public website: no login, published content only. [[DT-026-diwan|DIWAN]]: iSAQB's app where providers maintain their training dates.
