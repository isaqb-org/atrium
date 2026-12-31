---
id: SRC-037
type: source
title: "Roadmap: first production release of isaqb.org"
status: captured
created: 2026-12-22
updated: 2026-12-23
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/roadmap-first-production-release.md"
captured: 2026-12-22
sha256: 13329edbe94d4eca7b76abf88d5ceb4669d78a4e88aa6067884e75708a8a403f
captured-pages: ["[[RDM-001-first-production-release-of-isaqb-org]]", "[[RDM-002-first-version-of-the-provider-profile-self-service]]", "[[RDM-003-complete-site-search]]", "[[RDM-004-complete-provider-profile-self-service]]", "[[RDM-005-academic-partner-profile-self-service]]", "[[DT-020-training-date]]", "[[DT-029-admin-apps]]", "[[FR-011-provider-profile-maintenance]]", "[[ISS-013-how-does-atrium-get-the-training-data-from-diwan]]", "[[RDM-006-curriculum-pages-and-certification-body-maintenance]]", "[[STK-012-product-owner]]", "[[ISS-018-what-happens-to-content-that-exists-only-in-german]]", "[[ISS-027-what-do-the-automated-tests-in-the-build-check]]", "[[ISS-028-how-long-do-the-old-addresses-redirect]]", "[[ISS-029-which-server-answers-with-the-redirects]]", "[[ISS-030-what-does-the-login-page-offer-each-group]]", "[[ISS-031-which-special-addresses-does-isaqb-org-need]]", "[[ISS-032-how-does-the-search-handle-incomplete-input-and-weigh-result]]", "[[ISS-033-who-translates-content-that-is-missing-in-german]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]", "[[ISS-034-who-decides-whether-the-first-release-goes-ahead]]"]
---

# Roadmap: first production release of isaqb.org

Note on the dates and contents of the first production release and the provider self-service that follows it.

## Closing round
1. Which Must requirements outside the original list belong to the release? → Contact, downloads page, FAQ, and the certification body pages and list. Curriculum pages and the maintenance of certification body profiles come later ([[RDM-006-curriculum-pages-and-certification-body-maintenance|RDM-006]]).
2. What happens to content without a translation? → Nothing is translated before 2027-01-09. Everything that needs a translation gets an issue ([[ISS-033-who-translates-content-that-is-missing-in-german|ISS-033]]). The question assumed one German-only news item and provider descriptions in one language only. A check of the captured content showed otherwise: 24 blog posts, 6 news items and one FAQ entry lack German, nothing lacks English.
3. Who is responsible? → The product owners of atrium: ClaudiaF, MikeK and GernotS.
4. Who decides whether the release goes ahead? → At least two of the product owners, with the executive board and GerritB. The conditions are open, see [[ISS-034-who-decides-whether-the-first-release-goes-ahead|ISS-034]].
5. Added by GernotS: more steps towards the release. Done: the proof of concept on iSAQB's infrastructure (2026-12-22) and the one for capturing today's site in German and English. Open: automated tests in the build, collecting the addresses that need a redirect for a grace period, a proof of concept for the redirects (container with Caddy and rules), a login page in the hamburger menu that offers options by LDAP rights, fuzzy search, and special addresses. Each open step has an issue here and on GitHub.
6. Which server answers with the redirects? → Caddy ([[ISS-029-which-server-answers-with-the-redirects|ISS-029]]).
7. How long is the grace period for old addresses? → open. The Infrastructure Working Group, the product owners and the CTO decide it ([[ISS-028-how-long-do-the-old-addresses-redirect|ISS-028]]).
8. Who takes care of the login page? → GernotS, with GerritB as support ([atrium#58](https://github.com/isaqb-org/atrium/issues/58)).

## Decisions in the opening round
- All redirects must be in place by 2027-01-09.
- GerritB is available to help with the release.
- The tests run again after the final import, and today's isaqb.org is not edited from 2027-01-07 on.
- The interim app for training dates uses SQLite. Its interface to DIWAN remains to be clarified. GernotS says the attributes exchanged between atrium and DIWAN are fixed in a GitHub issue. That issue was not found ([atrium#52](https://github.com/isaqb-org/atrium/issues/52) asks for it).
- The release does not wait for that app. The fallback is a static data file, filled from today's site on 2027-01-07.
- The release has the core search, matching on the beginning of a word included. Fine-tuned weights, hits inside German compounds and synonyms follow later.
- isaqb.dev is the test environment. The prototype and the automated build run there from 2027-01-04.
- "Master data" is precise enough for the roadmap. The self-service of 2027-01-23 is a first version for training providers only. The LDAP copy, the weekly email and academic partners follow later, without a date.
