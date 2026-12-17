---
id: EIF-007
type: external-interface
title: Forgejo
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-035-context-systems]]"]
related: ["[[CTX-001-atrium-context]]", "[[DT-039-site-repository]]", "[[DT-044-profile-repository]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[ISS-013-how-does-atrium-get-the-training-data-from-diwan]]"]
tags: [external-interface]
partner: "iSAQB's Forgejo at forgejo.isaqb.org, which hosts atrium's repositories"
tier: core-operations
short-title: "Forgejo"
flows: 
  - { data: "Site content, templates and layout", direction: inbound, format: "Git", trigger: "Every site build", label: "site" }
  - { data: "Profiles of providers and academic partners", direction: both, format: "Git", trigger: "The admin app saves a profile; the LDAP copy job; every site build", label: "profiles" }
  - { data: "Start of a site build", direction: inbound, format: "open", trigger: "A change to the site or profile repository", label: "build start" }
---

# Forgejo

**Purpose.** Hosts the [[DT-039-site-repository|site repository]] ([[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]]) and the [[DT-044-profile-repository|profile repository]] ([[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own|DR-007]]). A change to either starts a site build.

**Flows.** The site build reads both repositories. The [[DT-029-admin-app|admin app]] and the LDAP copy job write profiles.

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> - Whether DIWAN delivers training dates through a Forgejo repository: [[ISS-013-how-does-atrium-get-the-training-data-from-diwan|ISS-013]].
