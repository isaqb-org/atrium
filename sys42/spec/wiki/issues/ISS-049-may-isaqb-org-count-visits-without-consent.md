---
id: ISS-049
type: issue
title: May isaqb.org count visits without consent?
status: open
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-063-usage-statistics-without-cookies]]"]
related: ["[[FR-064-count-the-visits-without-cookies]]", "[[CON-005-the-public-site-needs-no-consent-banner]]", "[[EIF-006-visitor-statistics-service]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[STK-012-product-owner]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: null
---

# May isaqb.org count visits without consent?

**What's unresolved.** isaqb.org counts visits with [[EIF-006-visitor-statistics-service|Plausible]] and does not ask for consent. The privacy policy relies on legitimate interest (Art. 6(1)(f) GDPR). Does the data protection officer agree?

**Affects.** [[FR-064-count-the-visits-without-cookies|FR-064]], [[CON-005-the-public-site-needs-no-consent-banner|CON-005]], [[EIF-006-visitor-statistics-service|EIF-006]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]]

**Context / evidence.** Plausible says that no consent is needed ([data policy](https://plausible.io/data-policy)). The German data protection authorities give no general answer: it depends on the exact configuration and purpose ([guidance on digital services](https://datenschutzkonferenz-online.de/media/oh/OH_Digitale_Dienste.pdf), paragraphs 87 to 94). Two points to show the officer: Plausible builds a daily identifier from IP address and browser data, and its script reads, but never writes, an opt-out flag in browser storage. If there is no answer by the first release, the site starts with Plausible ([[SRC-063-usage-statistics-without-cookies#Closing round|SRC-063, Q2]]). GitHub: [isaqb-org/atrium issue 64](https://github.com/isaqb-org/atrium/issues/64).

**Options.**
1. Yes: nothing changes.
2. Only with another configuration, for example through a proxy on isaqb.org: script or server change.
3. Only with consent: the site stops counting, because [[CON-005-the-public-site-needs-no-consent-banner|CON-005]] rules out a consent banner.

**Resolution.** —
