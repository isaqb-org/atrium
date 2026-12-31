---
id: CTX-001
type: context
title: atrium context
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-035-context-systems]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-040-statistics-for-the-board-the-cto-and-atrium-members]]", "[[SRC-044-members-page]]", "[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-048-statistics-in-atrium]]", "[[SRC-054-clear-up-dubious-training-dates]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-027-atrium]]", "[[EIF-001-public-isaqb-org]]", "[[EIF-002-isaqb-ldap-directory]]", "[[EIF-003-diwan]]", "[[EIF-004-mail-server]]", "[[EIF-005-map-provider]]", "[[EIF-006-visitor-statistics-service]]", "[[EIF-007-forgejo]]", "[[EIF-008-keycloak]]", "[[EIF-009-curriculum-repositories]]", "[[STK-001-training-provider]]", "[[STK-004-certification-prospect]]", "[[STK-007-editorial-team]]", "[[STK-008-operator]]", "[[STK-014-academic-partner]]", "[[FR-032-log-in-from-every-page]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[STK-003-member]]", "[[FR-041-members-page-and-member-self-service]]", "[[EIF-010-glossary-repository]]", "[[DT-048-glossary]]", "[[STK-015-glossary-working-group]]", "[[STK-016-training-dates-admin]]", "[[DT-053-organisation-profile-app]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]"]
tags: [context]
kind: technical
diagram: generated
---

# atrium context

**Diagram.** _Projected_ — generated from the external interfaces (`EIF.flows`) and the
user roles' `provides:`/`receives:` edges; not hand-maintained here.

**In scope.** [[DT-027-atrium|atrium]] is iSAQB's public website at www.isaqb.org with its search, curriculum and FAQ pages, the [[DT-030-provider-page|provider pages]] and academic-partner profiles, the members page ([[FR-041-members-page-and-member-self-service|FR-041]]), the [[DT-029-admin-apps|admin apps]] for profile self-service, and the newsletter sign-up. It shows data that other systems own, such as training dates and curricula, and keeps the profiles itself.

**Out of scope.**
- Maintaining [[DT-020-training-date|training dates]] and issuing certificates of attendance: [[EIF-003-diwan|DIWAN]] does. Until DIWAN goes live, atrium offers a service for training dates ([[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]]).
- Maintaining accounts, organisation master data and accreditations: the [[EIF-002-isaqb-ldap-directory|LDAP directory]] holds them, the operator maintains them. Address and descriptions are the exception ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]]).
- Writing and publishing curricula: the [[EIF-009-curriculum-repositories|curriculum repositories]] and [[EIF-001-public-isaqb-org|public.isaqb.org]] do.
- Writing the [[DT-048-glossary|glossary]]: the [[STK-015-glossary-working-group|glossary working group]] does, in the [[EIF-010-glossary-repository|glossary repository]].
- A contact form ([[FR-016-find-the-right-contact-for-a-concern|FR-016]]).

**External interfaces.**
- [[EIF-001-public-isaqb-org|public.isaqb.org]] — inbound · curriculum files and documents that atrium links to
- [[EIF-002-isaqb-ldap-directory|LDAP directory]] — both · organisation master data (changes to address and descriptions go back), accredited curricula, email addresses, member data
- [[EIF-003-diwan|DIWAN]] — inbound · training dates
- [[EIF-004-mail-server|Mail server]] — outbound · newsletter confirmations, accreditation notices, the operator's weekly digest
- [[EIF-005-map-provider|Map provider]] — inbound · map tiles and geo-coordinates (planned)
- [[EIF-006-visitor-statistics-service|Visitor statistics service]] (Plausible) — outbound · page views, clicks on external links, downloads and form submissions
- [[EIF-007-forgejo|Forgejo]] — inbound · site repository, build start
- [[EIF-008-keycloak|Keycloak]] — inbound · logins, organisation and groups of an account
- [[EIF-009-curriculum-repositories|Curriculum repositories]] — inbound · curriculum versions, dates, languages
- [[EIF-010-glossary-repository|Glossary repository]] — inbound · terms, references and links of the glossary

**User roles.**
- [[STK-004-certification-prospect|Certification prospect]] and other visitors — read the public site, sign up for the newsletter.
- [[STK-001-training-provider|Training provider]] and [[STK-014-academic-partner|academic partner]] — maintain their profile in the [[DT-053-organisation-profile-app|organisation profile app]].
- [[STK-016-training-dates-admin|Training dates admin]] — clears up the training dates of all providers, until DIWAN goes live.
- [[STK-003-member|Member]] — edits the own entry on the members page.
- [[STK-007-editorial-team|Editorial team]] — maintains the site's content and can maintain every organisation's profile.
- [[STK-008-operator|Operator]] — issues logins, maintains LDAP, watches profile changes.

**Explanation.** atrium owns little data itself: the profiles and the site's content. Everything else it reads at build time (training dates, curricula, the glossary, LDAP data), so the public site keeps working when a neighbour is down ([[QR-005-the-public-site-works-without-the-admin-app|QR-005]]). The admin apps are the only part that talks to Keycloak and LDAP while a user works.

> [!note] Open points
> - How training dates come from DIWAN: [[ISS-013-how-does-atrium-get-the-training-data-from-diwan|ISS-013]].
> - Which newsletter tool holds the subscribers and sends the newsletter: [[ISS-025-which-newsletter-tool-holds-the-subscribers-and-sends-the-ne|ISS-025]].
> - Which map provider: chosen later.
