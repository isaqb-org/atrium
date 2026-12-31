---
id: FR-032
type: functional-requirement
title: Log in from every page
status: draft
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-038-login-on-the-public-site]]"]
related: ["[[FR-033-show-the-services-an-account-may-use]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[EIF-008-keycloak]]", "[[DT-029-admin-apps]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[QR-005-the-public-site-works-without-the-admin-app]]", "[[STK-001-training-provider]]", "[[STK-014-academic-partner]]", "[[STK-003-member]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, login]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Log in from every page

## Story

As **someone with an iSAQB account** I want **to find one login on every page of the public site**, so that **I reach my services without knowing which system offers them**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** any page of the public site **then** it links the login in the More panel, in the menu on small screens, and in the bottom bar of the footer, as brand guide 1.1 says ([[SRC-038-login-on-the-public-site#Closing round|SRC-038, Q4]]).
- **Given** any kind of account ([[STK-001-training-provider|training provider]], [[STK-014-academic-partner|academic partner]], later [[STK-003-member|member]] and others) **then** the same login serves it.
- **Given** the login page **then** it explains briefly who logs in here, offers "Log in" and "Cancel", and leads people without an account to the contact page.
- **Given** the site is launched **then** the login is connected to [[EIF-008-keycloak|Keycloak]], even if no service is available yet ([[SRC-038-login-on-the-public-site#Decisions in the opening round|SRC-038]]).
- **Given** I choose "Log in" **then** Keycloak asks for username and password, and atrium never receives the password ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]).
- **Given** I am logged in **then** I see the services my account may use ([[FR-033-show-the-services-an-account-may-use|FR-033]]).
- **Given** a test version without Keycloak **then** the password field is switched off, a note says that this is a test, and nothing entered is sent or stored.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
