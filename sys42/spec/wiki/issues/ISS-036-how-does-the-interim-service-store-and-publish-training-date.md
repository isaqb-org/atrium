---
id: ISS-036
type: issue
title: How does the interim service store and publish training dates?
status: open
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]"]
related: ["[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[DT-020-training-date]]", "[[DT-028-training-finder]]", "[[STK-013-technical-owner]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[QR-005-the-public-site-works-without-the-admin-app]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-013-technical-owner]]"
resolved: null
---

# How does the interim service store and publish training dates?

**What's unresolved.** The interim service stores the [[DT-020-training-date|training dates]] in an SQLite database on a volume. Open is how they reach the [[DT-028-training-finder|training finder]], how fast a change is public, and whether iSAQB checks it first.

**Affects.** [[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]], [[DT-028-training-finder|training finder]]

**Context / evidence.** SQLite is settled ([[SRC-037-roadmap-first-production-release-of-isaqb-org|SRC-037]], decided by the human on 2026-12-23). The rest is decided when the service is planned ([[SRC-038-login-on-the-public-site#Closing round|SRC-038, Q2]]). The public site has to work without the admin app ([[QR-005-the-public-site-works-without-the-admin-app|QR-005]]).

**Options.**
1. A change starts a site build, which reads the dates from the database (recommended by the agent). The site stays static and keeps working when the service is down, but a change is public only after the build.
2. The training finder asks the service for the dates when a visitor opens it. Changes are public at once, but without the service the finder shows no dates.

**Resolution.** —
