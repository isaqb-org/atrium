---
id: FR-016
type: functional-requirement
title: Find the right contact for a concern
status: draft
created: 2026-12-16
updated: 2026-12-17
sources: ["[[SRC-028-contact-page]]", "[[SRC-035-context-systems]]"]
related: ["[[DT-002-isaqb-association]]", "[[DT-003-isaqb-gmbh]]", "[[DT-014-certification-body]]", "[[DT-016-training-provider]]", "[[DT-030-provider-page]]", "[[DT-034-content-tag]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[QR-003-every-core-task-by-keyboard-alone]]", "[[FR-020-show-the-list-of-certification-bodies]]", "[[CTX-001-atrium-context]]"]
tags: [functional-requirement]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: display
order: 2
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Find the right contact for a concern

## Story

As a **visitor** I want **to see who handles my concern and how to reach them**, so that **my question reaches someone who can answer it**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the contact page **then** it lists each concern with the organisation that handles it and that organisation's email address:

  | Concern | Handled by | Email address |
  |---|---|---|
  | Membership | [[DT-002-isaqb-association\|iSAQB association]] | office |
  | Press | [[DT-003-isaqb-gmbh\|iSAQB GmbH]] | press |
  | Everything else, such as certification, trainings or becoming a training provider | [[DT-003-isaqb-gmbh\|iSAQB GmbH]] | general contact |

- **Given** the contact page **then** it shows the postal addresses of both organisations, the [[DT-003-isaqb-gmbh|iSAQB GmbH]] in Potsdam and the [[DT-002-isaqb-association|iSAQB association]] in Ludwigshafen, and the phone number they share ([[SRC-028-contact-page#Closing round|SRC-028, Q4]]).
- **Given** a question about an exam or a certificate **then** the contact page names the visitor's [[DT-014-certification-body|certification body]] as the contact and links the [[FR-020-show-the-list-of-certification-bodies|list of certification bodies]].
- **Given** a question about a booked training **then** the contact page names the visitor's [[DT-016-training-provider|training provider]] as the contact and links the list of training providers, which leads to each [[DT-030-provider-page|provider page]].
- **Given** an email address on the contact page **then** it appears as visible text and as a `mailto:` link, neither spelled out nor put together by JavaScript.
- **Given** the contact page **then** it has no contact form ([[SRC-028-contact-page#Decisions in the opening round|SRC-028]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
