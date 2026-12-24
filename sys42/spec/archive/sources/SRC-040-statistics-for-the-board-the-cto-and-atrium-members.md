---
id: SRC-040
type: source
title: Statistics for the board, the CTO and atrium members
status: captured
created: 2026-12-23
updated: 2026-12-23
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/statistics-for-board-cto-and-atrium-members.md"
captured: 2026-12-23
sha256: b0f8df8aa5bc8b46279d688db636051bd7a5908a5fc28fb60823b28b8b2e1d21
captured-pages: ["[[FR-036-show-the-usage-statistics-after-the-login]]", "[[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible]]", "[[EIF-006-visitor-statistics-service]]", "[[CTX-001-atrium-context]]", "[[EIF-008-keycloak]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[STK-011-executive-board]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]"]
---

# Statistics for the board, the CTO and atrium members

Note: who sees the usage statistics of the public site after logging in, and which ones.

## Closing round
1. Priority of FR-036? → Could.
2. Who are the "atrium members" of the note? → The product owners of atrium.
3. Who decides who gets the permission? → The product owners, the CTO, the executive board and the council can each give it, to people or to roles.
4. How does atrium get the numbers from Plausible? → It fetches them itself and shows them on its own page. This resolves [[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible|ISS-038]].

## Decisions in the opening round
- The visit numbers of the public site come first. atrium's own figures follow as a story of their own, once someone names the figures they need.
- The numbers are internal: only the executive board, the CTO and the product owners see them, after a login through Keycloak. No link works without a login.
- Everybody who may see them sees the same page. One permission in Keycloak decides.
- The page shows visitors and page views, most-read pages, origin of visitors, downloads, clicks to training providers and old addresses that end in "page not found". Clicks to providers appear only as a total for all providers.
