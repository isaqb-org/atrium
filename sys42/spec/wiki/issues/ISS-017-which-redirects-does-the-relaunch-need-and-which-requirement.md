---
id: ISS-017
type: issue
title: Which redirects does the relaunch need, and which requirement demands them?
status: open
created: 2026-12-16
updated: 2026-12-16
sources: ["[[SRC-024-atrium-s-front-door-is-www-isaqb-org]]", "[[SRC-031-curriculum-downloads]]"]
related: ["[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[CON-001-atrium-lives-under-the-isaqb-org-domain]]", "[[STK-009-is-wg]]", "[[STK-008-operator]]", "[[ISS-016-are-the-addresses-of-translated-pages-in-english-or-translat]]", "[[ISS-022-who-hosts-the-isaqb-org-site]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]", "[[FR-022-keep-today-s-download-links-working]]"]
tags: [issue]
severity: major
kind: gap
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: null
---

# Which redirects does the relaunch need, and which requirement demands them?

**What's unresolved.** The addresses of today's isaqb.org must keep working or redirect. The human agreed to this and wanted a requirement in a capture of its own, which does not exist yet. The table of old and new addresses is missing too.

**Affects.** [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]], every address of today's site, and the host, which must answer with permanent redirects (301). The host is iSAQB's own web server ([[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner|CON-004]])

**Context / evidence.** Agreed in [[SRC-024-atrium-s-front-door-is-www-isaqb-org#Closing round|SRC-024, Q3]]. All 425 English addresses in the sitemaps change through DR-004. How many of the 350 German ones change depends on [[ISS-016-are-the-addresses-of-translated-pages-in-english-or-translat|ISS-016]]. Also missing: the existing rules of the WordPress Redirection plugin. The redirects of download addresses are decided in [[FR-022-keep-today-s-download-links-working|FR-022]]. GitHub: [isaqb-org/atrium issue](https://github.com/isaqb-org/atrium/issues/16).

**Options.**
1. Capture the requirement now, and build the table once [[ISS-016-are-the-addresses-of-translated-pages-in-english-or-translat|ISS-016]] is decided (recommended by the agent). The requirement does not depend on the table.
2. Capture both together after [[ISS-016-are-the-addresses-of-translated-pages-in-english-or-translat|ISS-016]] is decided. One step fewer, but the requirement stays missing until then.

**Resolution.** —
