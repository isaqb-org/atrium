---
id: EIF-002
type: external-interface
title: iSAQB LDAP directory
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]"]
related: ["[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[DT-044-profile-repository]]", "[[STK-008-operator]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]"]
tags: [external-interface]
partner: "iSAQB's LDAP directory, with Keycloak in front of it for logins"
tier: supply
short-title: "LDAP"
flows: 
  - { data: "Login and the organisation an account belongs to", direction: inbound, format: "Keycloak login", trigger: "A provider or academic partner logs in to the admin app", label: "login" }
  - { data: "Name, postal address, descriptions per organisation", direction: inbound, format: "LDAP attributes o, postalAddress, description", trigger: "The copy job, at least daily", label: "organisation data" }
---

# iSAQB LDAP directory

**Purpose.** iSAQB's directory of accounts and organisations. Every login to atrium goes through it ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]), and it is the source of an organisation's name, postal address and descriptions ([[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]]).

**Flows.** At login, Keycloak tells the [[DT-029-admin-app|admin app]] who the account is and which organisation it belongs to. A job copies name (`o`), postal address (`postalAddress`) and descriptions (`description`) of every organisation into the [[DT-044-profile-repository|profile repository]] ([[FR-026-copy-ldap-data-into-the-profiles|FR-026]]). atrium only reads LDAP; the [[STK-008-operator|operator]] maintains it. LDAP records accreditations per trainer, not per provider.

**Belongs to.** No context page yet.

> [!note] Open points
> - How LDAP holds descriptions in several languages: [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]].
> - Whether a provider's accredited CPSA trainings can come from LDAP: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].
