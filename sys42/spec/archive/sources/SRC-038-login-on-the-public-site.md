---
id: SRC-038
type: source
title: Login on the public site
status: captured
created: 2026-12-23
updated: 2026-12-23
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/login-on-the-public-site.md"
captured: 2026-12-23
sha256: 9704e618d97d31b99e6efa4028468aff260e2a65e91e99f201ae4407ab2b4032
captured-pages: ["[[FR-032-log-in-from-every-page]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[ISS-035-what-can-people-change-under-master-data-self-service]]", "[[ISS-036-how-does-the-interim-service-store-and-publish-training-date]]", "[[ISS-037-how-do-the-training-dates-move-from-atrium-to-diwan]]", "[[EIF-008-keycloak]]", "[[EIF-003-diwan]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[CTX-001-atrium-context]]", "[[FR-010-show-the-partner-logo-marquee]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-028-tell-a-provider-when-its-accredited-curricula-change]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[DT-020-training-date]]", "[[DT-029-admin-apps]]", "[[ISS-008-core-tasks-for-alumni-members-and-employers]]", "[[ISS-013-how-does-atrium-get-the-training-data-from-diwan]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]"]
---

# Login on the public site

Note: one login for everybody with an account, reachable from every page, and what comes after it.

## Closing round
1. Priorities of FR-032, FR-033 and FR-034? → Must for the interim training dates service (FR-034), Should for the other two.
2. How does the interim service publish training dates, how fast, and does iSAQB check them? → To be decided when the service is planned. Most likely an SQLite database on a volume ([[ISS-036-how-does-the-interim-service-store-and-publish-training-date|ISS-036]]).
3. What happens to those dates when DIWAN goes live? → They are handed over to DIWAN. How: open ([[ISS-037-how-do-the-training-dates-move-from-atrium-to-diwan|ISS-037]]).
4. Does the brand guide get the login line in the More panel? → Yes, in version 1.1.
5. Correct the sentence in FR-011 that iSAQB checks every change before it goes public? → Yes, remove it. FR-011 takes a much more relaxed approach.
6. Which fields does a provider profile need? → Name, logo, postal address and website. Everything else is optional, the training format included.
7. What does the logo marquee show for a provider without a logo? → Its name as text, in a tile of the same size.

## Decisions in the opening round
- "Log in" is on the public site from launch, although self-service comes later. After the login, tiles show the services. In production they lead to the available functions and apps.
- Keycloak is connected by launch, so the login is real from the first day. Until then, the test version has its password field switched off and says that it is a test.
- An account sees only the tiles of services meant for it. A grey tile means: meant for you, not available yet. The test version shows all tiles.
- Test tiles added: training dates self-service, usage statistics, DIWAN, master data self-service.
- For a grace period, perhaps a few weeks in January 2027, atrium offers its own self-service for training dates. DIWAN replaces it when it goes live.
- What people can change under master data self-service stays open. DR-005 stays valid until that is decided.
- The texts on the tiles are written once the pages behind them are designed.
