---
id: FR-045
type: functional-requirement
title: Leave the members page
status: draft
created: 2026-12-24
updated: 2026-12-24
sources: ["[[SRC-044-members-page]]"]
related: ["[[DT-046-member-profile]]", "[[FR-042-show-the-public-members-page]]", "[[FR-044-edit-the-own-member-profile]]", "[[EIF-002-isaqb-ldap-directory]]", "[[EIF-004-mail-server]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]"]
tags: [functional-requirement, member-profile]
stereotype: agile
level: story
parent: ["[[FR-041-members-page-and-member-self-service]]"]
building-blocks: []
priority: Must
lane: platform
order:
goal: ["[[GOAL-001-atrium-vision]]"]
delivery:
delivery-checked:
---

# Leave the members page

## Story

As a [[STK-003-member|member]] I want **to leave the members page whenever I like**, so that **I decide whether I appear in public**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I am logged in **when** I switch my entry off **then** it is gone from the public page within one hour, and I need not give a reason ([[SRC-044-members-page#Decisions in the opening round|SRC-044]]).
- **Given** I cannot or do not want to log in **when** I write to the iSAQB office **then** the office does it for me.
- **Given** my entry is off **then** the photo's old address no longer works either.
- **Given** my entry is off **when** the data from the [[EIF-002-isaqb-ldap-directory|LDAP directory]] is copied again **then** it stays off. Only I can switch it on again.
- **Given** the page goes live for the first time **then** every member got an email at least four weeks before, with the date and how to leave. Whoever leaves in that time never appears.
- **Given** I become a member after that **then** I am told about the page before I appear on it.
- **Given** I leave the association **then** my entry disappears within 24 hours of the change in LDAP, and photo and texts are deleted.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
