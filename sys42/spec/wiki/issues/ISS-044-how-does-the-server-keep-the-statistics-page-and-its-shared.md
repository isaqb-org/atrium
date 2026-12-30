---
id: ISS-044
type: issue
title: How does the server keep the statistics page and its shared links behind the login?
status: open
created: 2026-12-30
updated: 2026-12-30
sources: ["[[SRC-048-statistics-in-atrium]]"]
related: ["[[FR-036-show-the-usage-statistics-after-the-login]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[EIF-006-visitor-statistics-service]]", "[[EIF-008-keycloak]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[STK-013-technical-owner]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: agent
owner: "[[STK-013-technical-owner]]"
resolved: null
---

# How does the server keep the statistics page and its shared links behind the login?

**What's unresolved.** The site is static files. How does the web server ask [[EIF-008-keycloak|Keycloak]] for the login and the permission before it delivers a page below `/login/services/`? And where do the shared links of the statistics page live, so that nobody without the permission can read them?

**Affects.** [[FR-036-show-the-usage-statistics-after-the-login|FR-036]], [[FR-033-show-the-services-an-account-may-use|FR-033]], [[EIF-008-keycloak|EIF-008]]

**Context / evidence.** Plausible cannot embed a [dashboard with a password](https://plausible.io/docs/embed-dashboard), so a shared link works for everybody who has it. On 2026-12-30 the links are in `content/usage-statistics.yml` in the site repository, which everybody with an account on forgejo.isaqb.org can read ([[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]]). They stay in its Git history, so new links have to replace them when the login is enforced ([[SRC-048-statistics-in-atrium#Decisions in the opening round|SRC-048]]).

**Options.** For the shared links:
1. A secret of the build on Forgejo: the build puts the links into the page, the file keeps only name and description of each website. A new website needs one entry and one secret.
2. The server adds the links when it delivers the page, after it has checked the login. The build never sees them, but the page is no longer a plain static file.

**Resolution.** Open.
