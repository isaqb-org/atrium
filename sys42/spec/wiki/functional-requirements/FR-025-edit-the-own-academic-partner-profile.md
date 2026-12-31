---
id: FR-025
type: functional-requirement
title: Edit the own academic-partner profile
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-035-context-systems]]", "[[SRC-036-social-media-links-on-isaqb-org]]", "[[SRC-057-rules-for-uploaded-logos]]", "[[SRC-058-self-service-for-organisation-profiles]]", "[[SRC-060-no-training-prices-no-availability]]"]
related: ["[[STK-014-academic-partner]]", "[[DT-029-admin-apps]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-014-manage-provider-accounts]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-006-publish-profile-changes-without-review]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]", "[[QR-007-a-first-time-user-completes-a-profile-unaided]]", "[[DT-012-curriculum]]", "[[EIF-005-map-provider]]", "[[FR-060-upload-a-logo]]", "[[DT-053-organisation-profile-app]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[FR-061-maintain-every-organisation-s-profile]]", "[[FR-062-take-over-the-existing-profiles]]", "[[FR-063-send-profile-changes-to-ldap]]", "[[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how]]", "[[CON-006-atrium-shows-no-training-prices-and-no-availability]]"]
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

- **Given** I am logged in to the [[DT-053-organisation-profile-app|organisation profile app]] **then** I can create and update my own profile, and no other ([[QR-004-every-account-reaches-only-its-own-profile|QR-004]]).
- **Given** I log in and my organisation has no profile yet **then** I create it, with name and postal address already filled in from LDAP.
- **Given** the name, the preview, publishing, restoring an earlier state, changes by someone else at the same time, and acting for several organisations **then** the same rules apply as for training providers ([[FR-012-edit-the-own-provider-profile|FR-012]]).
- **Given** the postal address **then** I can change it, and country and city are taken from it ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]]). It is read-only as long as the app cannot send changes to LDAP ([[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how|ISS-047]]).
- **Given** my profile **then** I edit the postal address, the logo and its alternative text, the website link, the geo-coordinates, the [[DT-012-curriculum|CPSA curricula]] we teach or examine, social media links, and a short description.
- **Given** the social media links **then** they are optional, and the same rules apply as for training providers ([[FR-012-edit-the-own-provider-profile|FR-012]], [[SRC-036-social-media-links-on-isaqb-org#Decisions in the opening round|SRC-036]]).
- **Given** no alternative text for the logo **then** the partner's name is used.
- **Given** the logo **then** the same rules apply as for training providers ([[FR-060-upload-a-logo|FR-060]], [[SRC-034-provider-and-academic-partner-profile-self-service#Closing round|SRC-034, Q5]]).
- **Given** the short description **then** it is required in German and English, at most 80 words per language ([[SRC-034-provider-and-academic-partner-profile-self-service#Closing round|SRC-034, Q3]]).
- **Given** a text in my profile **then** the same rule on prices and free seats applies as for training providers ([[FR-012-edit-the-own-provider-profile|FR-012]], [[CON-006-atrium-shows-no-training-prices-and-no-availability|CON-006]]).
- **Given** the geo-coordinates **then** atrium computes them from the postal address, and I can correct them ([[SRC-034-provider-and-academic-partner-profile-self-service#Closing round|SRC-034, Q4]]).
- **Given** the curricula taught **then** I choose them from the list of CPSA curricula, Foundation Level and Advanced Level modules. They are our own statement, not an accreditation.
- **Given** I publish a valid change **then** it is public within one hour, without review ([[DR-006-publish-profile-changes-without-review|DR-006]], [[QR-006-a-profile-change-is-public-within-one-hour|QR-006]]).
- **Given** I want my profile removed **then** I request deletion in the app, and the operator or the editorial team deletes it ([[FR-061-maintain-every-organisation-s-profile|FR-061]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - Whether the app may send changes to LDAP: [[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how|ISS-047]].
