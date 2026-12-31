---
id: DT-044
type: domain-term
title: profile repository
status: deprecated
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-035-context-systems]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-039-site-repository]]", "[[DT-029-admin-apps]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[EIF-007-forgejo]]", "[[DT-053-organisation-profile-app]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]"]
tags: [domain-term, atrium]
aliases: []
translations: {}
bounded-context: atrium
agreed: false
stereotype:
---

# profile repository

> [!note] No longer used: the profiles are kept in the [[DT-053-organisation-profile-app|organisation profile app]] ([[DR-012-keep-organisation-profiles-in-sqlite|DR-012]]).

**Definition.** The Git repository on iSAQB's Forgejo that holds the profiles of [[DT-016-training-provider|training providers]] and [[STK-014-academic-partner|academic partners]], one per organisation, with their logos.

**In context.** The [[DT-029-admin-apps|admin app]] writes the fields the organisation edits; a job copies the fields from the [[EIF-002-isaqb-ldap-directory|LDAP directory]] ([[FR-026-copy-ldap-data-into-the-profiles|FR-026]]). The site build reads it ([[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own|DR-007]]). It holds no personal contact data: the contact person of an organisation is its LDAP account. It can be read by the members of the atrium organisation on Forgejo, the operators, the site build and invited collaborators, and by no one else ([[SRC-034-provider-and-academic-partner-profile-self-service#Closing round|SRC-034, Q10]]).

**Distinguish from.** [[DT-039-site-repository|Site repository]]: holds the site's templates, layout and content files, not the profiles. [[EIF-002-isaqb-ldap-directory|LDAP directory]]: the source of the organisation's name, address and descriptions, not of the rest of the profile.
