---
id: FR-044
type: functional-requirement
title: Edit the own member profile
status: draft
created: 2026-12-24
updated: 2026-12-24
sources: ["[[SRC-044-members-page]]"]
related: ["[[DT-046-member-profile]]", "[[DT-017-trainer]]", "[[DT-029-admin-app]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[FR-045-leave-the-members-page]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-006-publish-profile-changes-without-review]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]"]
tags: [functional-requirement, member-profile]
stereotype: agile
level: story
parent: ["[[FR-041-members-page-and-member-self-service]]"]
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-001-atrium-vision]]"]
delivery:
delivery-checked:
---

# Edit the own member profile

## Story

As a [[STK-003-member|member]] I want **to edit my [[DT-046-member-profile|member profile]] myself**, so that **the members page shows me the way I want**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I am logged in and I am a member **then** the tile "My member profile" ([[FR-033-show-the-services-an-account-may-use|FR-033]]) opens my own profile, and no other ([[QR-004-every-account-reaches-only-its-own-profile|QR-004]]).
- **Given** my account belongs to no member **then** I see no such tile.
- **Given** my profile **then** I can add, change and remove my photo, company, city, a short text, website and social media links. All of them are optional.
- **Given** the photo **then** it is JPG or PNG, at least 400 × 400 px and at most 2 MB. atrium crops it to a square ([[SRC-044-members-page#Closing round|SRC-044, Q5]]).
- **Given** the short text **then** it has at most 60 words per language, in German, English or both. A language without a text shows the other one.
- **Given** my name, member status, roles in iSAQB bodies and the trainings I am accredited for **then** I see them but cannot change them, and the page says whom to ask ([[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]]).
- **Given** I am an accredited [[DT-017-trainer|trainer]] **then** I can agree to be shown as one. The default is no.
- **Given** iSAQB still has an old photo of me **then** only I see it, and it is published only once I confirm it.
- **Given** I save a valid change **then** it is public within one hour, without review ([[DR-006-publish-profile-changes-without-review|DR-006]], [[QR-006-a-profile-change-is-public-within-one-hour|QR-006]]).
- **Given** the members page **then** a link "Edit your entry" leads to the login.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
