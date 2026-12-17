---
id: FR-027
type: functional-requirement
title: Sign up for the newsletter
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-035-context-systems]]"]
related: ["[[EIF-004-mail-server]]", "[[ISS-025-which-newsletter-tool-holds-the-subscribers-and-sends-the-ne]]", "[[DT-027-atrium]]"]
tags: [functional-requirement, newsletter]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: display
order:
goal: []
delivery:
delivery-checked:
---

# Sign up for the newsletter

## Story

As a **visitor** I want **to sign up for iSAQB's newsletter on the site**, so that **I hear about news without checking the site**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I enter my email address and sign up **then** atrium sends a confirmation email through the [[EIF-004-mail-server|mail server]], and I am subscribed only after I confirm it (double opt-in, [[SRC-035-context-systems#Closing round|SRC-035, Q1]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - Where the subscribers are kept and which tool sends the newsletter: [[ISS-025-which-newsletter-tool-holds-the-subscribers-and-sends-the-ne|ISS-025]].
