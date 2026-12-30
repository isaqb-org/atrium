---
id: ISS-038
type: issue
title: How does atrium get the visit numbers from Plausible?
status: resolved
created: 2026-12-23
updated: 2026-12-30
sources: ["[[SRC-040-statistics-for-the-board-the-cto-and-atrium-members]]", "[[SRC-048-statistics-in-atrium]]"]
related: ["[[FR-036-show-the-usage-statistics-after-the-login]]", "[[EIF-006-visitor-statistics-service]]", "[[EIF-008-keycloak]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[GOAL-008-low-cost-of-ownership]]", "[[ISS-044-how-does-the-server-keep-the-statistics-page-and-its-shared]]", "[[STK-013-technical-owner]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: agent
owner: "[[STK-013-technical-owner]]"
resolved: 2026-12-30
---

# How does atrium get the visit numbers from Plausible?

**What's unresolved.** The visit numbers are in [[EIF-006-visitor-statistics-service|Plausible]]. How does atrium show them only to people who are logged in through [[EIF-008-keycloak|Keycloak]] and have the permission?

**Affects.** [[FR-036-show-the-usage-statistics-after-the-login|FR-036]], [[EIF-006-visitor-statistics-service|EIF-006]]

**Context / evidence.** The numbers are internal, and no link may work without a login ([[SRC-040-statistics-for-the-board-the-cto-and-atrium-members#Decisions in the opening round|SRC-040]]). Clicks to providers may appear only as a total. On its own, this rules out Plausible's [shared links](https://plausible.io/docs/shared-links) and its [embedded dashboard](https://plausible.io/docs/embed-dashboard), which cannot have a password. The plans are those of the [price list](https://plausible.io/#pricing), checked on 2026-12-23.

**Resolution.** atrium embeds Plausible's own dashboards on a page behind the login ([[SRC-048-statistics-in-atrium#Closing round|SRC-048, Q1]]). The login and the permission take the place of the password that an embedded dashboard cannot have. Clicks to providers reach Plausible without the target address, so the dashboard shows only their total. Not chosen: the [Stats API](https://plausible.io/docs/stats-api), which needs Plausible's Business plan and charts of our own, and accounts at Plausible or its single sign-on, which mean a second login or the Enterprise plan. How the server enforces the login and where the shared links live is open: [[ISS-044-how-does-the-server-keep-the-statistics-page-and-its-shared|ISS-044]]. See [[FR-036-show-the-usage-statistics-after-the-login|FR-036]].
