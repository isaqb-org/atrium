---
id: FR-012
type: functional-requirement
title: "Edit the own provider profile"
status: draft
created: 2026-11-26
updated: 2026-12-23
sources: ["[[SRC-022-provider-profile]]", "[[SRC-027-provider-profile-pages]]", "[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-036-social-media-links-on-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]"]
related: ["[[DT-030-provider-page]]", "[[DT-029-admin-app]]", "[[DT-037-partner-logo-marquee]]", "[[GOAL-005-multilingual-platform]]", "[[FR-011-provider-profile-maintenance]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[FR-015-show-the-public-provider-page]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-006-publish-profile-changes-without-review]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]", "[[QR-007-a-first-time-user-completes-a-profile-unaided]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]"]
tags: [functional-requirement, provider-profile]
stereotype: agile
level: story
parent: ["[[FR-011-provider-profile-maintenance]]"]
building-blocks: []
priority: Should
lane: platform
order: 2
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Edit the own provider profile

## Story

As a [[STK-001-training-provider|training provider]] I want **to create and update my profile myself**, so that **I need not ask iSAQB for every change**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I am logged in to the [[DT-029-admin-app|admin app]] **then** I can create and update my own profile, and no other ([[QR-004-every-account-reaches-only-its-own-profile|QR-004]]).
- **Given** I log in and my organisation has no profile yet **then** I create it, with the fields from LDAP already filled in.
- **Given** my profile **then** I edit the logo and its alternative text, the website link, the public contact email, phone, social media links and training formats. Name, postal address and descriptions come from LDAP and I cannot change them; the operator does ([[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]], [[FR-026-copy-ldap-data-into-the-profiles|FR-026]]).
- **Given** a change to a profile after launch **then** it is published only with name, logo, postal address and website link. All other fields are optional ([[SRC-038-login-on-the-public-site#Closing round|SRC-038, Q6]]).
- **Given** the training formats **then** I choose any of classroom, online/remote and eLearning, or none.
- **Given** a profile **then** phone and social media links are optional ([attributes in atrium issue 21](https://github.com/isaqb-org/atrium/issues/21#issuecomment-7565883601)).
- **Given** the social media links **then** I enter at most five and choose the networks myself; atrium excludes no network ([[SRC-036-social-media-links-on-isaqb-org#Decisions in the opening round|SRC-036]]).
- **Given** no alternative text for the logo **then** the provider's name is used.
- **Given** the postal address **then** country and city are taken from it, and I do not enter them again.
- **Given** the accredited CPSA trainings of my profile **then** iSAQB sets them after accreditation, and I cannot change them.
- **Given** the description **then** it is optional in every language; a language without one falls back to English ([[GOAL-005-multilingual-platform|GOAL-005]]). It comes from LDAP ([[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]]).
- **Given** the description **then** it has at most 230 words per language. The operator keeps to this when maintaining it in LDAP; atrium does not check it ([[SRC-034-provider-and-academic-partner-profile-self-service#Closing round|SRC-034, Q1]]).
- **Given** the logo **then** it is PNG (transparent background preferred), JPG or SVG; landscape; at least 600 px wide if raster; at most 500 KB. One file serves the marquee (about 160 × 64 px) and the provider page (up to 300 px wide); atrium scales it.
- **Given** I save a valid change **then** it is public within one hour, without review ([[DR-006-publish-profile-changes-without-review|DR-006]], [[QR-006-a-profile-change-is-public-within-one-hour|QR-006]]).
- **Given** I want my profile removed **then** I request deletion in the admin app, and the operator deletes it ([[FR-014-manage-provider-accounts|FR-014]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - Who enters the accredited CPSA trainings: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].
> - How LDAP holds descriptions in several languages: [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]].

## History

> 230-word hard limit kept from today's longest profiles on isaqb.org, by the human, 2026-11-26. Logo formats and sizes proposed by the agent.
