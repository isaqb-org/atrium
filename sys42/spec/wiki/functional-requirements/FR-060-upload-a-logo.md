---
id: FR-060
type: functional-requirement
title: Upload a logo
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-057-rules-for-uploaded-logos]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-019-maintain-the-certification-body-profiles]]", "[[FR-010-show-the-partner-logo-marquee]]", "[[DR-006-publish-profile-changes-without-review]]", "[[QR-008-profile-data-never-breaks-the-site-build]]", "[[QR-009-every-profile-change-is-traceable]]", "[[STK-001-training-provider]]", "[[STK-014-academic-partner]]", "[[DT-029-admin-apps]]", "[[DT-038-home-page]]", "[[STK-008-operator]]", "[[FR-014-manage-provider-accounts]]", "[[FR-046-show-the-supporting-members]]", "[[RDM-002-first-version-of-the-provider-profile-self-service]]", "[[RDM-004-complete-provider-profile-self-service]]", "[[DT-053-organisation-profile-app]]"]
tags: [functional-requirement, provider-profile, academic-partner-profile]
stereotype: agile
level: story
parent: ["[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]"]
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Upload a logo

## Story

As a [[STK-001-training-provider|training provider]] or [[STK-014-academic-partner|academic partner]] I want **to upload the logo I have, and be told at once if it does not fit**, so that **it looks good everywhere on isaqb.org without my preparing several files**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I upload a file in the [[DT-053-organisation-profile-app|organisation profile app]] **then** the app checks its real content, not only its name, by these rules. If it refuses the file, it gives the reason:

| Check | If it fails |
|---|---|
| The content is PNG, JPG or SVG | refused |
| At most 1 MB | refused |
| Landscape or square, not portrait | refused |
| PNG, JPG: the longer side has at least 600 px | refused, with the measured size |
| SVG: no scripts and no external references | refused |
| Not wider than 4:1 | accepted, with the hint that it is hardly readable in the circle on the [[DT-038-home-page|home page]] |
| PNG: transparent background | accepted, with a hint |

- **Given** a file with any dpi value **then** the app ignores that value. Only the number of pixels counts.
- **Given** a valid logo **then** the app cuts off empty margins, scales the longer side down to at most 1200 px, converts the logo to WebP, SVG included, and removes metadata such as place and camera. It never enlarges a logo.
- **Given** a valid logo **then** the app makes the sizes the site needs. It keeps the uploaded file but never publishes it.
- **Given** a valid logo **then** I see it in the circle, in the list and on the profile before I publish it.
- **Given** a new logo **then** the previous one is kept. Both my organisation and the [[STK-008-operator|operator]] can restore it ([[SRC-057-rules-for-uploaded-logos#Closing round|SRC-057, Q1]]).
- **Given** a logo that was on isaqb.org before self-service **then** it stays as it is until someone uploads a new one, even if it breaks a rule.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
