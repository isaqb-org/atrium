---
id: FR-025
type: functional-requirement
title: Edit the own academic-partner profile
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-035-context-systems]]", "[[SRC-036-social-media-links-on-isaqb-org]]", "[[SRC-057-rules-for-uploaded-logos]]"]
related: ["[[STK-014-academic-partner]]", "[[DT-029-admin-app]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-014-manage-provider-accounts]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-006-publish-profile-changes-without-review]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]", "[[QR-007-a-first-time-user-completes-a-profile-unaided]]", "[[DT-012-curriculum]]", "[[EIF-005-map-provider]]", "[[FR-060-upload-a-logo]]"]
tags: [functional-requirement, academic-partner-profile]
stereotype: agile
level: story
parent: ["[[FR-024-academic-partner-profile-maintenance]]"]
building-blocks: []
priority: Should
lane: platform
order: 6
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Edit the own academic-partner profile

## Story

As an [[STK-014-academic-partner|academic partner]] I want **to create and update my profile myself**, so that **I need not ask iSAQB for every change**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I am logged in to the [[DT-029-admin-app|admin app]] **then** I can create and update my own profile, and no other ([[QR-004-every-account-reaches-only-its-own-profile|QR-004]]).
- **Given** I log in and my organisation has no profile yet **then** I create it, with name and postal address already filled in from LDAP.
- **Given** name and postal address **then** they come from LDAP and I cannot change them; country and city are taken from the postal address ([[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]]).
- **Given** my profile **then** I edit the logo and its alternative text, the website link, the geo-coordinates, the [[DT-012-curriculum|CPSA curricula]] we teach or examine, social media links, and a short description.
- **Given** the social media links **then** they are optional, and the same rules apply as for training providers ([[FR-012-edit-the-own-provider-profile|FR-012]], [[SRC-036-social-media-links-on-isaqb-org#Decisions in the opening round|SRC-036]]).
- **Given** no alternative text for the logo **then** the partner's name is used.
- **Given** the logo **then** the same rules apply as for training providers ([[FR-060-upload-a-logo|FR-060]], [[SRC-034-provider-and-academic-partner-profile-self-service#Closing round|SRC-034, Q5]]).
- **Given** the short description **then** it is required in German and English, at most 80 words per language ([[SRC-034-provider-and-academic-partner-profile-self-service#Closing round|SRC-034, Q3]]).
- **Given** the geo-coordinates **then** atrium computes them from the postal address, and I can correct them ([[SRC-034-provider-and-academic-partner-profile-self-service#Closing round|SRC-034, Q4]]).
- **Given** the curricula taught **then** I choose them from the list of CPSA curricula, Foundation Level and Advanced Level modules. They are our own statement, not an accreditation.
- **Given** I save a valid change **then** it is public within one hour, without review ([[DR-006-publish-profile-changes-without-review|DR-006]], [[QR-006-a-profile-change-is-public-within-one-hour|QR-006]]).
- **Given** I want my profile removed **then** I request deletion in the admin app, and the operator deletes it ([[FR-014-manage-provider-accounts|FR-014]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
