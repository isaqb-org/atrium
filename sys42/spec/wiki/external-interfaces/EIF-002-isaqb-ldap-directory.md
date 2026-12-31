---
id: EIF-002
type: external-interface
title: iSAQB LDAP directory
status: draft
created: 2026-12-17
updated: 2026-12-24
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-035-context-systems]]", "[[SRC-044-members-page]]"]
related: ["[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[DT-044-profile-repository]]", "[[STK-008-operator]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[CTX-001-atrium-context]]", "[[FR-041-members-page-and-member-self-service]]", "[[DT-046-member-profile]]", "[[ISS-039-does-ldap-hold-the-member-data-that-the-members-page-needs]]"]
tags: [external-interface]
partner: "iSAQB's LDAP directory, with Keycloak in front of it for logins"
tier: supply
short-title: "LDAP"
flows: 
  - { data: "Name, postal address, descriptions per organisation", direction: inbound, format: "LDAP attributes o, postalAddress, description", trigger: "The copy job, at least daily", label: "organisation data" }
  - { data: "Accredited CPSA curricula per provider", direction: inbound, format: "open, see ISS-014", trigger: "The copy job, at least daily", label: "accreditations" }
  - { data: "Email address of a provider's account", direction: inbound, format: "LDAP attribute", trigger: "atrium sends a notice to the provider", label: "email address" }
  - { data: "Name, member status, roles in iSAQB bodies and accreditations as trainer, per member", direction: inbound, format: "open", trigger: "The copy job, at least daily (planned)", label: "member data" }
---

# iSAQB LDAP directory

**Purpose.** iSAQB's directory of accounts and organisations. Every login to atrium goes through it ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]), and it is the source of an organisation's name, postal address and descriptions ([[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]]).

**Flows.** Logins go through [[EIF-008-keycloak|Keycloak]], which checks them against LDAP. A job copies name (`o`), postal address (`postalAddress`) and descriptions (`description`) of every organisation into the [[DT-044-profile-repository|profile repository]] ([[FR-026-copy-ldap-data-into-the-profiles|FR-026]]). atrium only reads LDAP; the [[STK-008-operator|operator]] maintains it. Once [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]] is settled, the job also copies a provider's accredited CPSA curricula. LDAP records accreditations per trainer, not per provider. atrium reads the email address of a provider's account to send it notices ([[FR-028-tell-a-provider-when-its-accredited-curricula-change|FR-028]]). atrium checks nothing a provider enters against LDAP. For the members page, atrium is to read name, member status, roles in iSAQB bodies and accreditations as trainer of every [[DT-004-member|member]] ([[FR-041-members-page-and-member-self-service|FR-041]]).

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> - How LDAP holds descriptions in several languages: [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]].
> - Whether a provider's accredited CPSA trainings can come from LDAP: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].
> - Whether LDAP holds member status and roles in iSAQB bodies, and whether every member has an account: [[ISS-039-does-ldap-hold-the-member-data-that-the-members-page-needs|ISS-039]].
