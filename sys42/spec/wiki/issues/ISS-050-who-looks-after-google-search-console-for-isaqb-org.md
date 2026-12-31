---
id: ISS-050
type: issue
title: Who looks after Google Search Console for isaqb.org?
status: open
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-063-usage-statistics-without-cookies]]"]
related: ["[[FR-064-count-the-visits-without-cookies]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[EIF-006-visitor-statistics-service]]", "[[FR-036-show-the-usage-statistics-after-the-login]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: null
---

# Who looks after Google Search Console for isaqb.org?

**What's unresolved.** Google Search Console shows which search terms lead to isaqb.org, and which addresses and redirects Google finds broken. Who sets it up, who checks the reports after the relaunch, and who keeps access?

**Affects.** [[FR-031-keep-today-s-page-addresses-urls-working|FR-031]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]]

**Context / evidence.** It needs no script on the page if the domain is confirmed through a DNS entry. Its data does not appear on the statistics page for now ([[SRC-063-usage-statistics-without-cookies#Closing round|SRC-063, Q4]]). GitHub: [isaqb-org/atrium issue 43](https://github.com/isaqb-org/atrium/issues/43), with the proposal below.

**Options.**
1. A neutral Google account of iSAQB confirms the whole domain through DNS, with at least two more owners. Someone checks the reports weekly in the first four weeks, then monthly.
2. No Search Console: failing old addresses show only in the visit numbers ([[FR-064-count-the-visits-without-cookies|FR-064]]), and problems in Google's index stay unnoticed.

**Resolution.** —
