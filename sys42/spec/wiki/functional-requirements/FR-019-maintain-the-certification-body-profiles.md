---
id: FR-019
type: functional-requirement
title: Maintain the certification body profiles
status: draft
created: 2026-12-16
updated: 2026-12-31
sources: ["[[SRC-029-certification-body-profiles]]", "[[SRC-036-social-media-links-on-isaqb-org]]", "[[SRC-057-rules-for-uploaded-logos]]"]
related: ["[[STK-007-editorial-team]]", "[[DT-014-certification-body]]", "[[DT-040-certification-body-page]]", "[[DT-041-exam-type]]", "[[DT-008-foundation-level]]", "[[DT-009-advanced-level]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-018-show-the-public-certification-body-page]]", "[[FR-020-show-the-list-of-certification-bodies]]", "[[ISS-026-who-edits-the-certification-body-profiles]]", "[[FR-060-upload-a-logo]]"]
tags: [functional-requirement, certification-body]
stereotype: agile
level: story
parent: ["[[FR-017-certification-body-profiles]]"]
building-blocks: []
priority: Must
lane: platform
order: 5
goal: ["[[GOAL-004-clear-path-to-certification]]"]
delivery:
delivery-checked:
---

# Maintain the certification body profiles

## Story

As the [[STK-007-editorial-team|editorial team]] I want **to enter and update the profiles of the certification bodies myself**, so that **atrium needs no logins and no review step for a handful of rarely changing profiles**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a [[DT-014-certification-body|certification body]] licensed by iSAQB **then** the editorial team enters its profile, and the body has no login to atrium.
- **Given** a body sends a change **when** the editorial team enters it **then** it is published without a further review step.
- **Given** a profile **then** name, website link, contact email, postal address, description in German and English, logo, countries, exam languages, CPSA levels and [[DT-041-exam-type|exam types]] are required. Descriptions in further languages are optional.
- **Given** a profile **then** social media links are optional, at most five, on networks the certification body chooses ([[SRC-036-social-media-links-on-isaqb-org#Closing round|SRC-036, Q3]]).
- **Given** a description of more than 230 words in one language **when** the editorial team saves it **then** atrium refuses it and shows the word count.
- **Given** the logo **then** the logo rules for training providers apply ([[FR-060-upload-a-logo|FR-060]]).
- **Given** the CPSA levels **then** only [[DT-008-foundation-level|Foundation Level]] and [[DT-009-advanced-level|Advanced Level]] can be chosen.
- **Given** the exam types **then** only online and on site can be chosen.
- **Given** a body loses its licence **when** the editorial team removes its profile **then** its page disappears, and its address redirects to the [[FR-020-show-the-list-of-certification-bodies|list of certification bodies]] ([[SRC-029-certification-body-profiles#Closing round|SRC-029, Q2]]).

How the editorial team edits a profile (for example in one of the [[DT-029-admin-apps|admin apps]] or as a content file in the [[DT-039-site-repository|site repository]]) is an architecture decision.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - Who edits the certification body profiles: [[ISS-026-who-edits-the-certification-body-profiles|ISS-026]].
