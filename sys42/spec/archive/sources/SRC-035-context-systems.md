---
id: SRC-035
type: source
title: Context systems
status: captured
created: 2026-12-17
updated: 2026-12-17
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/constraints/context-systems.md"
captured: 2026-12-17
sha256: 364955ffe927bc9218e511fc4385bb3b8a5f7c352b8d6683773b99b36f28fd42
captured-pages: ["[[CTX-001-atrium-context]]", "[[EIF-001-public-isaqb-org]]", "[[EIF-002-isaqb-ldap-directory]]", "[[EIF-003-diwan]]", "[[EIF-004-mail-server]]", "[[EIF-005-map-provider]]", "[[EIF-006-visitor-statistics-service]]", "[[EIF-007-forgejo]]", "[[EIF-008-keycloak]]", "[[EIF-009-curriculum-repositories]]", "[[ISS-025-which-newsletter-tool-holds-the-subscribers-and-sends-the-ne]]", "[[FR-027-sign-up-for-the-newsletter]]", "[[FR-028-tell-a-provider-when-its-accredited-curricula-change]]", "[[FR-014-manage-provider-accounts]]", "[[FR-016-find-the-right-contact-for-a-concern]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[DT-026-diwan]]", "[[DT-027-atrium]]", "[[DT-039-site-repository]]", "[[DT-042-curriculum-repository]]", "[[DT-044-profile-repository]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[ISS-013-how-does-atrium-get-the-training-data-from-diwan]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]"]
---

# Context systems

Note listing atrium's neighbour systems for a context diagram: DIWAN, LDAP, a mail server, a map provider, Plausible and public.isaqb.org.

## Closing round
1. Is the newsletter sign-up double opt-in? → Yes: subscribed only after confirming the email.
2. Does one map provider serve geocoding and map tiles? → Yes; geocoding is needed with the academic-partner self-service, the map comes in a later release.
3. Priorities of the newsletter sign-up (FR-027) and the accreditation-change notice (FR-028)? → FR-027 Should, FR-028 Could.
4. Mirror ISS-025 (newsletter tool) as a public GitHub issue? → No, it stays in the wiki.

## Decisions in the opening round
- LDAP supplies login (through Keycloak), organisation master data (name, postal address, descriptions) and, once ISS-014 is settled, accredited CPSA curricula. atrium checks nothing a provider enters against LDAP.
- atrium sends three kinds of email: newsletter sign-up confirmations, notices of changed accredited curricula, and the operator's weekly digest.
- There is no contact form; FR-016 stands.
- Where the newsletter subscribers live and which tool sends the newsletter is not known yet.
- A notice of changed accredited curricula goes to the provider's LDAP account address and to its public contact email.
- The map provider is a planned neighbour; which provider is open. External map tiles may need visitors' consent.
- Visitor statistics are a generic neighbour, "visitor statistics service", with Plausible as the proposal.
- Forgejo, Keycloak and the curriculum repositories are neighbours of their own.
