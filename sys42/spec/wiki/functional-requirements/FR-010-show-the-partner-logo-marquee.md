---
id: FR-010
type: functional-requirement
title: "Show the partner logo marquee"
status: draft
created: 2026-11-26
updated: 2026-12-31
sources: ["[[SRC-021-partner-logo-marquee]]", "[[SRC-024-atrium-s-front-door-is-www-isaqb-org]]", "[[SRC-029-certification-body-profiles]]", "[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-057-rules-for-uploaded-logos]]"]
related: ["[[DT-037-partner-logo-marquee]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]", "[[GOAL-006-technical-excellence-of-the-running-site]]", "[[DT-016-training-provider]]", "[[DT-030-provider-page]]", "[[STK-001-training-provider]]", "[[ISS-004-provider-profiles-in-atrium-or-diwan]]", "[[ISS-011-how-providers-with-several-companies-count]]", "[[DT-006-reviewer]]", "[[DT-038-home-page]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[DT-014-certification-body]]", "[[DR-006-publish-profile-changes-without-review]]", "[[FR-060-upload-a-logo]]"]
tags: [functional-requirement, fairness]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: display
order: 1
goal: ["[[GOAL-009-fairness-towards-providers-and-trainers]]"]
delivery:
delivery-checked:
---

# Show the partner logo marquee

## Story

As a [[STK-001-training-provider|training provider]] I want **my logo on the [[DT-038-home-page|home page]] to have the same chance as every other provider's to appear early**, so that **no provider gets a permanent edge from a fixed order**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the home page **then** it shows the [[DT-037-partner-logo-marquee|partner logo marquee]] with the logos of all active accredited [[DT-016-training-provider|training providers]]; suspended or departed providers and trainers do not appear. Logos of [[DT-014-certification-body|certification bodies]] never appear ([[SRC-029-certification-body-profiles#Decisions in the opening round|SRC-029]]).
- **Given** a provider with several companies or locations **then** it appears exactly once, with one logo. The provider chooses that logo and maintains it with its profile.
- **Given** a provider whose profile has no logo yet, for example one taken over from today's isaqb.org **then** its name stands as text in a tile of the same size ([[SRC-038-login-on-the-public-site#Closing round|SRC-038, Q7]]).
- **Given** I open or reload the home page **then** the order is drawn at random anew; there is no sorting, not even alphabetical.
- **Given** JavaScript is not available **then** an order applies that is drawn at random anew on every deploy ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).
- **Given** any logo **then** it links to the provider's [[DT-030-provider-page|provider page]], and its link or alternative text names the provider.
- **Given** the mouse pointer is on the marquee or a logo has the keyboard focus **then** the marquee stops.
- **Given** the marquee **then** it has a visible control to stop it (WCAG 2.2.2).
- **Given** the visitor has set reduced motion **then** the marquee does not move and shows the logos static, in the random order.
- **Given** any two logos **then** each gets a white circle of the same size, for the same time in the visible area. Inside the circle, each logo is as large as fits without touching the edge ([[SRC-057-rules-for-uploaded-logos#Decisions in the opening round|SRC-057]]).
- **Given** many visits **then** each provider is about equally often among the first visible logos, measured as in [[GOAL-009-fairness-towards-providers-and-trainers|GOAL-009]] (share of top-k positions within ±10 % of k/n).
- **Given** the marquee **then** the home page still reaches Lighthouse performance ≥ 95 ([[GOAL-006-technical-excellence-of-the-running-site|GOAL-006]]); logos outside the visible area load only when needed.
- **Given** the marquee **then** it sets no cookies, tracks nothing and stores no order shown.

Out of scope: paid placements, featured partners, personalisation. Where the random order is drawn, browser or server, is an architecture decision.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.

## History

> Partly reverse-engineered from the current isaqb.org home page and overhauled by the atrium team, 2026-10-26. One logo per provider and the fairness metric counting providers, decided by the human, 2026-11-26. Priority Should confirmed by the human: a home page without the marquee is acceptable at launch. The provider chooses its one logo, decided by the human.
