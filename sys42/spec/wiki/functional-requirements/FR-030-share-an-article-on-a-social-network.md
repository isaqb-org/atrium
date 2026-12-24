---
id: FR-030
type: functional-requirement
title: Share an article on a social network
status: draft
created: 2026-12-21
updated: 2026-12-24
sources: ["[[SRC-036-social-media-links-on-isaqb-org]]"]
related: ["[[FR-029-link-isaqb-s-social-media-accounts-in-the-footer]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[FR-040-show-the-topic-tags-of-an-article]]"]
tags: [functional-requirement, social-media]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Could
lane: display
order:
goal: []
delivery:
delivery-checked:
---

# Share an article on a social network

## Story

As a **visitor** I want **to share an article on a social network**, so that **my contacts can read it too**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** an article, that is a blog post or a news item ([[SRC-036-social-media-links-on-isaqb-org#Closing round|SRC-036, Q2]]), **then** a share row below it offers LinkedIn, XING and Facebook, and no other network ([[SRC-036-social-media-links-on-isaqb-org#Decisions in the opening round|SRC-036]]).
- **Given** a share link **when** I follow it **then** the network opens with the address of the article filled in.
- **Given** the share row **then** its links are plain links: the page loads no widget and no script of a network, and the links work without JavaScript ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
