---
id: EIF-007
type: external-interface
title: Forgejo
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-035-context-systems]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[CTX-001-atrium-context]]", "[[DT-039-site-repository]]", "[[DT-044-profile-repository]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[ISS-013-how-does-atrium-get-the-training-data-from-diwan]]", "[[DT-053-organisation-profile-app]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]"]
tags: [external-interface]
partner: "iSAQB's Forgejo at forgejo.isaqb.org, which hosts atrium's repositories"
tier: core-operations
short-title: "Forgejo"
flows: 
  - { data: "Site content, templates and layout", direction: inbound, format: "Git", trigger: "Every site build", label: "site" }
  - { data: "Start of a site build", direction: inbound, format: "open", trigger: "A change to the site repository or a published profile", label: "build start" }
---

# Forgejo

**Purpose.** Hosts the [[DT-039-site-repository|site repository]] ([[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]]). A change to it, or a published profile change, starts a site build.

**Flows.** The site build reads the repository. The profiles come from the [[DT-053-organisation-profile-app|organisation profile app]], not from Forgejo ([[DR-012-keep-organisation-profiles-in-sqlite|DR-012]]).

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> - Whether DIWAN delivers training dates through a Forgejo repository: [[ISS-013-how-does-atrium-get-the-training-data-from-diwan|ISS-013]].
