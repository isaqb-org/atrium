---
id: FR-046
type: functional-requirement
title: Show the supporting members
status: draft
created: 2026-12-24
updated: 2026-12-31
sources: ["[[SRC-044-members-page]]", "[[SRC-057-rules-for-uploaded-logos]]", "[[SRC-058-self-service-for-organisation-profiles]]", "[[SRC-062-provider-neutrality]]"]
related: ["[[DT-004-member]]", "[[DT-016-training-provider]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[FR-042-show-the-public-members-page]]", "[[ISS-007-english-labels-of-member-types]]", "[[FR-060-upload-a-logo]]", "[[DT-053-organisation-profile-app]]", "[[CON-008-atrium-favours-no-provider-trainer-or-certification-body]]"]
tags: [functional-requirement, member-profile]
stereotype: agile
level: story
parent: ["[[FR-041-members-page-and-member-self-service]]"]
building-blocks: []
priority: Should
lane: display
order:
goal: ["[[GOAL-001-atrium-vision]]"]
delivery:
delivery-checked:
---

# Show the supporting members

## Story

As a **supporting [[STK-003-member|member]]** I want **my company to appear with its logo on the members page**, so that **our support of iSAQB is visible**, as isaqb.org promises.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the members page **then** a section of its own shows every company that is a supporting member, with logo, name and a link to its website ([[SRC-044-members-page#Decisions in the opening round|SRC-044]]).
- **Given** the section **then** all companies are shown alike: same area, same design.
- **Given** a company that is also a [[DT-016-training-provider|training provider]] **then** nothing on the page suggests that its membership is an accreditation.
- **Given** logo and link **then** the iSAQB office maintains them ([[SRC-044-members-page#Closing round|SRC-044, Q6]]).
- **Given** the logo **then** the same rules apply as for training providers ([[FR-060-upload-a-logo|FR-060]], [[SRC-057-rules-for-uploaded-logos#Closing round|SRC-057, Q2]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - A company can be a training provider and a supporting member. A mark on its profile in the [[DT-053-organisation-profile-app|organisation profile app]] could then replace a second logo.
