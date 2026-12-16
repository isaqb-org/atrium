---
id: FR-012
type: functional-requirement
title: "Edit the own provider profile"
status: draft
created: 2026-11-26
updated: 2026-12-16
sources: ["[[SRC-022-provider-profile]]", "[[SRC-027-provider-profile-pages]]"]
related: ["[[DT-030-provider-page]]", "[[DT-029-admin-app]]", "[[DT-037-partner-logo-marquee]]", "[[GOAL-005-multilingual-platform]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-013-review-a-profile-change-before-publication]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[FR-015-show-the-public-provider-page]]"]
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

- **Given** I am logged in to the [[DT-029-admin-app|admin app]] **then** I can create and update my own profile, and no other.
- **Given** a change to a profile after launch **then** it is published only with name, logo, description, postal address, website link, contact email and at least one training format (classroom, online/remote, eLearning).
- **Given** a profile **then** phone and social media links are optional ([attributes in atrium issue 21](https://github.com/isaqb-org/atrium/issues/21#issuecomment-7565883601)).
- **Given** no alternative text for the logo **then** the provider's name is used.
- **Given** the postal address **then** country and city are taken from it, and I do not enter them again.
- **Given** the accredited CPSA trainings of my profile **then** iSAQB sets them after accreditation, and I cannot change them.
- **Given** the description **then** it is required in German and English; Spanish, French and later languages are optional and fall back to English ([[GOAL-005-multilingual-platform|GOAL-005]]).
- **Given** a description of more than 230 words in one language **when** I save **then** the admin app refuses it and shows the word count.
- **Given** the logo **then** it is PNG (transparent background preferred), JPG or SVG; landscape; at least 600 px wide if raster; at most 500 KB. One file serves the marquee (about 160 × 64 px) and the provider page (up to 300 px wide); atrium scales it.
- **Given** I save a change **then** it waits for review and is not public yet ([[FR-013-review-a-profile-change-before-publication|FR-013]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - Who enters the accredited CPSA trainings: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].

## History

> 230-word hard limit kept from today's longest profiles on isaqb.org; German and English required, by the human, 2026-11-26. Logo formats and sizes proposed by the agent.
