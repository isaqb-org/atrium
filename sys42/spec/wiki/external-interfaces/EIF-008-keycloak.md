---
id: EIF-008
type: external-interface
title: Keycloak
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-035-context-systems]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-040-statistics-for-the-board-the-cto-and-atrium-members]]"]
related: ["[[CTX-001-atrium-context]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DT-029-admin-apps]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[FR-032-log-in-from-every-page]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[FR-036-show-the-usage-statistics-after-the-login]]"]
tags: [external-interface]
partner: "iSAQB's Keycloak, which handles every login against the LDAP directory"
tier: support
short-title: "Keycloak"
flows: 
  - { data: "Login, the organisation and the groups an account belongs to", direction: inbound, format: "open", trigger: "Someone with an iSAQB account logs in to atrium", label: "login" }
---

# Keycloak

**Purpose.** Every login to atrium goes through Keycloak, which checks it against the [[EIF-002-isaqb-ldap-directory|LDAP directory]] ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]). atrium manages no passwords.

**Flows.** At login, Keycloak tells the [[DT-029-admin-apps|admin apps]] who the account is, which organisation it belongs to and which groups it is in. The groups, such as "may see usage statistics" ([[FR-036-show-the-usage-statistics-after-the-login|FR-036]]), decide which services the account sees ([[FR-033-show-the-services-an-account-may-use|FR-033]]).

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> None.
