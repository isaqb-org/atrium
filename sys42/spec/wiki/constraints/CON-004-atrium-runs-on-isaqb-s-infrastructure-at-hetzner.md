---
id: CON-004
type: constraint
title: atrium runs on iSAQB's infrastructure at Hetzner
status: draft
created: 2026-12-16
updated: 2026-12-31
sources: ["[[SRC-028-contact-page]]", "[[SRC-037-roadmap-first-production-release-of-isaqb-org]]"]
related: ["[[STK-009-is-wg]]", "[[STK-008-operator]]", "[[DT-029-admin-apps]]", "[[CON-001-atrium-lives-under-the-isaqb-org-domain]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[GOAL-008-low-cost-of-ownership]]", "[[ISS-022-who-hosts-the-isaqb-org-site]]", "[[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]"]
tags: [constraint]
category: organizational
---

# atrium runs on iSAQB's infrastructure at Hetzner

**Constraint.** All of [[DT-027-atrium|atrium]] runs on iSAQB's own infrastructure at Hetzner: the public site at www.isaqb.org and the [[DT-029-admin-apps|admin apps]] ([[SRC-028-contact-page#Closing round|SRC-028, Q2]]). That infrastructure provides the web server, routing, backup, monitoring and updates.

**Rationale / origin.** iSAQB's infrastructure already provides these services. Its [[STK-009-is-wg|iSAQB Infrastructure Working Group]] is atrium's [[STK-008-operator|operator]] ([[SRC-028-contact-page#Decisions in the opening round|SRC-028]]).

**Impact.** Rules out a separate hosting service for the site or the admin apps. The permanent redirects (301) of the relaunch are configured on iSAQB's web server, Caddy ([[FR-031-keep-today-s-page-addresses-urls-working|FR-031]]). The details of the setup are not known yet.
