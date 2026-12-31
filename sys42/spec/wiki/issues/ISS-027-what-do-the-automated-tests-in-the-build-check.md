---
id: ISS-027
type: issue
title: What do the automated tests in the build check?
status: open
created: 2026-12-23
updated: 2026-12-31
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-059-no-consent-banner-usage-measurement-without-cookies]]"]
related: ["[[RDM-001-first-production-release-of-isaqb-org]]", "[[GOAL-006-technical-excellence-of-the-running-site]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[CON-005-the-public-site-needs-no-consent-banner]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-013-technical-owner]]"
resolved: null
---

# What do the automated tests in the build check?

**What's unresolved.** Automated tests run in every build from 2027-01-05. They check at least all internal links. Which further checks are needed, and whether a failed check stops the deployment, is not decided.

**Affects.** [[RDM-001-first-production-release-of-isaqb-org|RDM-001]], [[GOAL-006-technical-excellence-of-the-running-site|GOAL-006]], [[FR-031-keep-today-s-page-addresses-urls-working|FR-031]]

**Context / evidence.** The site repository has a workflow for type check, build and link check that does not run yet. The deployment runs without checks. One further check is decided: no page sets a cookie or loads anything from outside, except the visitor statistics ([[CON-005-the-public-site-needs-no-consent-banner|CON-005]], [[SRC-059-no-consent-banner-usage-measurement-without-cookies#Closing round|SRC-059, Q1]]). GitHub: [isaqb-org/atrium issue 57](https://github.com/isaqb-org/atrium/issues/57).

**Options.**
1. Links and redirects for the first release, further checks later (recommended by the agent). A failed check stops the deployment.
2. Also keyboard use, pages without JavaScript and the query list of the search from the start. More certainty, but more work before the release.

**Resolution.** —
