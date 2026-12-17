---
id: EIF-008
type: external-interface
title: Keycloak
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-035-context-systems]]"]
related: ["[[CTX-001-atrium-context]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DT-029-admin-app]]", "[[QR-004-every-account-reaches-only-its-own-profile]]"]
tags: [external-interface]
partner: "iSAQB's Keycloak, which handles every login against the LDAP directory"
tier: support
short-title: "Keycloak"
flows: 
  - { data: "Login and the organisation an account belongs to", direction: inbound, format: "open", trigger: "A provider or academic partner logs in to the admin app", label: "login" }
---

# Keycloak

**Purpose.** Every login to atrium goes through Keycloak, which checks it against the [[EIF-002-isaqb-ldap-directory|LDAP directory]] ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]). atrium manages no passwords.

**Flows.** At login, Keycloak tells the [[DT-029-admin-app|admin app]] who the account is and which organisation it belongs to.

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> None.
