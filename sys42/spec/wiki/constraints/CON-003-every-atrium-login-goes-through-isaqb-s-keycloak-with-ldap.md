---
id: CON-003
type: constraint
title: Every atrium login goes through iSAQB's Keycloak with LDAP
status: draft
created: 2026-12-16
updated: 2026-12-31
sources: ["[[SRC-027-provider-profile-pages]]", "[[SRC-035-context-systems]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-040-statistics-for-the-board-the-cto-and-atrium-members]]"]
related: ["[[STK-008-operator]]", "[[STK-009-is-wg]]", "[[DT-029-admin-apps]]", "[[FR-014-manage-provider-accounts]]", "[[EIF-008-keycloak]]", "[[FR-032-log-in-from-every-page]]", "[[FR-036-show-the-usage-statistics-after-the-login]]"]
tags: [constraint]
category: technical
---

# Every atrium login goes through iSAQB's Keycloak with LDAP

**Constraint.** Every login to atrium goes through iSAQB's standard authentication, Keycloak with LDAP.

**Rationale / origin.** Given by the [[STK-009-is-wg|iSAQB Infrastructure Working Group]] and the [[STK-008-operator|operator]].

**Impact.** atrium manages no passwords of its own. Applies to the [[DT-029-admin-apps|admin apps]], for provider and academic-partner self-service. Who gets access stays with the [[STK-008-operator|operator]] ([[FR-014-manage-provider-accounts|FR-014]]), except for the usage statistics ([[FR-036-show-the-usage-statistics-after-the-login|FR-036]]).
