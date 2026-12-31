---
id: SRC-027
type: source
title: Provider-profile pages
status: captured
created: 2026-12-16
updated: 2026-12-16
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/provider-profile-pages.md"
captured: 2026-12-16
sha256: 9421f61d84f18db9cd82122d7c3538d116972340da1e0fcb6c3d31dd28d581f3
captured-pages: ["[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[FR-015-show-the-public-provider-page]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-014-manage-provider-accounts]]", "[[DT-029-admin-apps]]", "[[DT-030-provider-page]]", "[[STK-008-operator]]", "[[STK-009-is-wg]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]"]
---

# Provider-profile pages

Note on the provider-profile pages: what a page shows today, the profile data and the self-service.

## Closing round
1. Do today's profiles go online at launch if they lack required data? → Yes, as they are; the required fields apply to every change after launch.
2. How important is the public page? → Must.
3. Who enters the accredited CPSA trainings? → Not decided. Open: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].

## Decisions in the opening round
- The short description of the requirements lives in FR-011, with a new story for the public page (FR-015).
- The public page shows all profile data and the training dates.
- Keycloak and LDAP login is a constraint given by the iSAQB Infrastructure Working Group and the operator.
- Required: name, logo, description in German and English, postal address, website, email, at least one training format. Optional: phone, social media links.
