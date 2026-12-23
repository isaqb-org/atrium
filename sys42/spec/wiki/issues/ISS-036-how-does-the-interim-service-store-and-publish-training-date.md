---
id: ISS-036
type: issue
title: How does the interim service store and publish training dates?
status: open
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-038-login-on-the-public-site]]"]
related: ["[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[DT-020-training-date]]", "[[DT-028-training-finder]]", "[[STK-013-technical-owner]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-013-technical-owner]]"
resolved: null
---

# How does the interim service store and publish training dates?

**What's unresolved.** Where the interim service for [[DT-020-training-date|training dates]] stores them, how they reach the [[DT-028-training-finder|training finder]], how fast a change is public, and whether iSAQB checks it first.

**Affects.** [[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]], [[DT-028-training-finder|training finder]]

**Context / evidence.** To be decided when the service is planned ([[SRC-038-login-on-the-public-site#Closing round|SRC-038, Q2]]).

**Options.**
1. An SQLite database on a volume. The most likely choice so far. How its data reaches the site is still to be designed.
2. Files in a repository of their own, like the profiles ([[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own|DR-007]]): every change is recorded and starts a site build.

**Resolution.** —
