---
id: ISS-029
type: issue
title: Which server answers with the redirects?
status: resolved
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]"]
related: ["[[RDM-001-first-production-release-of-isaqb-org]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]", "[[STK-009-is-wg]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: human
owner: "[[STK-013-technical-owner]]"
resolved: 2026-12-23
---

# Which server answers with the redirects?

**What's unresolved.** Which server answers with the redirects from old addresses, and how it gets the rules, is not settled.

**Affects.** [[FR-031-keep-today-s-page-addresses-urls-working|FR-031]], [[FR-022-keep-today-s-download-links-working|FR-022]], [[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner|CON-004]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]]

**Context / evidence.** [[SRC-037-roadmap-first-production-release-of-isaqb-org|SRC-037]] plans a proof of concept with a container that holds Caddy and the redirect rules. In the GitHub issue, GerritB first names Caddy and later Apache with a `.htaccess`. GitHub: [isaqb-org/atrium issue 49](https://github.com/isaqb-org/atrium/issues/49).

**Options.**
1. Caddy, which also delivers the files. The build writes the rules, and Caddy reloads after a change.
2. Apache with a `.htaccess` that the build writes. No reload, but another web server to run.
3. Traefik for whole domains, Caddy or Apache for pages and files.

**Resolution.** Option 1: Caddy answers with the redirects ([[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner|CON-004]]). How Caddy gets the rules and when it reloads is worked out in the proof of concept ([atrium#49](https://github.com/isaqb-org/atrium/issues/49)).
