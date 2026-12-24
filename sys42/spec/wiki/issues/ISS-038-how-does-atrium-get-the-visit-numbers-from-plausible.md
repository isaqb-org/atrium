---
id: ISS-038
type: issue
title: How does atrium get the visit numbers from Plausible?
status: resolved
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-040-statistics-for-the-board-the-cto-and-atrium-members]]"]
related: ["[[FR-036-show-the-usage-statistics-after-the-login]]", "[[EIF-006-visitor-statistics-service]]", "[[EIF-008-keycloak]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[GOAL-008-low-cost-of-ownership]]", "[[STK-013-technical-owner]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: agent
owner: "[[STK-013-technical-owner]]"
resolved: 2026-12-23
---

# How does atrium get the visit numbers from Plausible?

**What's unresolved.** The visit numbers are in [[EIF-006-visitor-statistics-service|Plausible]]. How does atrium show them only to people who are logged in through [[EIF-008-keycloak|Keycloak]] and have the permission?

**Affects.** [[FR-036-show-the-usage-statistics-after-the-login|FR-036]], [[EIF-006-visitor-statistics-service|EIF-006]]

**Context / evidence.** The numbers are internal, and no link may work without a login ([[SRC-040-statistics-for-the-board-the-cto-and-atrium-members#Decisions in the opening round|SRC-040]]). Clicks to providers may appear only as a total. This rules out Plausible's [shared links](https://plausible.io/docs/shared-links) and its [embedded dashboard](https://plausible.io/docs/embed-dashboard), which cannot have a password. The plans are those of the [price list](https://plausible.io/#pricing), checked on 2026-12-23.

**Resolution.** atrium fetches the numbers through Plausible's [Stats API](https://plausible.io/docs/stats-api) and shows them on a page of its own, behind the login ([[SRC-040-statistics-for-the-board-the-cto-and-atrium-members#Closing round|SRC-040, Q4]]). This needs Plausible's Business plan. Accounts at Plausible, or its single sign-on, were not chosen: they mean a second login or the Enterprise plan, and Plausible's own dashboard may show the clicks per provider. See [[FR-036-show-the-usage-statistics-after-the-login|FR-036]].
