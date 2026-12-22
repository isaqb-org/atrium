---
id: ISS-017
type: issue
title: Which redirects does the relaunch need, and which requirement demands them?
status: resolved
created: 2026-12-16
updated: 2026-12-22
sources: ["[[SRC-024-atrium-s-front-door-is-www-isaqb-org]]", "[[SRC-031-curriculum-downloads]]"]
related: ["[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[CON-001-atrium-lives-under-the-isaqb-org-domain]]", "[[STK-009-is-wg]]", "[[STK-008-operator]]", "[[ISS-016-are-the-addresses-of-translated-pages-in-english-or-translat]]", "[[ISS-022-who-hosts-the-isaqb-org-site]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]", "[[FR-022-keep-today-s-download-links-working]]", "[[DR-008-keep-addresses-in-english-in-every-language]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]"]
tags: [issue]
severity: major
kind: gap
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: 2026-12-22
---

# Which redirects does the relaunch need, and which requirement demands them?

**What's unresolved.** The addresses of today's isaqb.org must keep working or redirect. The human agreed to this and wanted a requirement in a capture of its own, which does not exist yet. The table of old and new addresses is missing too.

**Affects.** [[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]], every address of today's site, and the host, which must answer with permanent redirects (301). The host is iSAQB's own web server ([[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner|CON-004]])

**Context / evidence.** Agreed in [[SRC-024-atrium-s-front-door-is-www-isaqb-org#Closing round|SRC-024, Q3]]. All 425 English addresses in the sitemaps change through DR-004. Of the 350 German ones, 173 change, because addresses are English in every language ([[DR-008-keep-addresses-in-english-in-every-language|DR-008]]). Also missing: the existing rules of the WordPress Redirection plugin. The redirects of download addresses are decided in [[FR-022-keep-today-s-download-links-working|FR-022]]. GitHub: [isaqb-org/atrium issue](https://github.com/isaqb-org/atrium/issues/16).

**Options.**
1. Capture the requirement now, and build the table separately (recommended by the agent). The requirement does not depend on the table.
2. Capture both together. One step fewer, but the requirement stays missing until the table is ready.

**Resolution.** Option 1: [[FR-031-keep-today-s-page-addresses-urls-working|FR-031]] demands the redirects, with priority Must. Archive pages, such as tag and category pages, get one rule per group. The table is built in [atrium#16](https://github.com/isaqb-org/atrium/issues/16).
