---
id: FR-048
type: functional-requirement
title: Reach the service status from the footer
status: draft
created: 2026-12-28
updated: 2026-12-28
sources: ["[[SRC-046-status-link-in-footer]]"]
related: ["[[FR-032-log-in-from-every-page]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[STK-003-member]]", "[[STK-008-operator]]", "[[ISS-042-how-does-isaqb-org-show-the-service-status]]"]
tags: [functional-requirement, service-status]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Reach the service status from the footer

## Story

As **someone who uses iSAQB's services, such as a [[STK-003-member|member]]**, I want **to reach the current status of these services from the footer of every page**, so that **I know whether to wait or to report a problem**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** any page of the public site **then** the bottom bar of its footer has a link "Status", directly before "Log in" ([[SRC-046-status-link-in-footer#Closing round|SRC-046, Q1]]), visible to everyone, without a login ([[SRC-046-status-link-in-footer#Decisions in the opening round|SRC-046]]).
- **Given** I choose "Status" **then** a page of isaqb.org opens, with its usual header and footer, that shows the current status of the services from <https://status.isaqb.org/services>.
- **Given** any language of the site **then** the status itself is shown in English ([[SRC-046-status-link-in-footer#Closing round|SRC-046, Q2]]).
- **Given** the status cannot be shown inside that page **then** the page says so and links to <https://status.isaqb.org/services> ([[SRC-046-status-link-in-footer#Decisions in the opening round|SRC-046]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> - How the page shows the status is not decided ([[ISS-042-how-does-isaqb-org-show-the-service-status|ISS-042]]).
