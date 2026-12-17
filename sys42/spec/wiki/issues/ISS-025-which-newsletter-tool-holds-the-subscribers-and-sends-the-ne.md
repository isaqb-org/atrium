---
id: ISS-025
type: issue
title: Which newsletter tool holds the subscribers and sends the newsletter?
status: open
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-035-context-systems]]"]
related: ["[[FR-027-sign-up-for-the-newsletter]]", "[[EIF-004-mail-server]]", "[[CTX-001-atrium-context]]", "[[GOAL-008-low-cost-of-ownership]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: null
---

# Which newsletter tool holds the subscribers and sends the newsletter?

**What's unresolved.** atrium offers the newsletter sign-up and sends its confirmation ([[FR-027-sign-up-for-the-newsletter|FR-027]]). Where the subscribers are kept, and which tool writes and sends the newsletter, is not known.

**Affects.** [[FR-027-sign-up-for-the-newsletter|FR-027]], [[CTX-001-atrium-context|CTX-001]]

**Context / evidence.** [[SRC-035-context-systems|SRC-035]] names the newsletter sign-up as a use of the mail server. [[GOAL-008-low-cost-of-ownership|GOAL-008]] counts the newsletter among the services that cost money.

**Options.**
1. An external newsletter tool keeps the subscribers and sends; atrium hands each confirmed sign-up over. The tool becomes another neighbour.
2. atrium keeps the subscribers and sends through the [[EIF-004-mail-server|mail server]]: personal data inside atrium, more to build.

**Resolution.** —
