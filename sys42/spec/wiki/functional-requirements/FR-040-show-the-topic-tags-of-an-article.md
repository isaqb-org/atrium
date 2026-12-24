---
id: FR-040
type: functional-requirement
title: Show the topic tags of an article
status: draft
created: 2026-12-24
updated: 2026-12-24
sources: ["[[SRC-043-topic-tags-for-blog-posts]]"]
related: ["[[DT-045-topic-tag]]", "[[FR-039-tag-articles-from-one-list]]", "[[FR-030-share-an-article-on-a-social-network]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, blog]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: display
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Show the topic tags of an article

## Story

As a **visitor** I want **to see the topics of an article at a glance**, so that **I can tell whether it is relevant to me and find more on the same topic**.

An article is a blog post or a news item.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** an article with [[DT-045-topic-tag|topic tags]] **then** its page shows each of them as a chip.
- **Given** a chip on the page of an article **when** I follow it **then** a list shows all articles of the same kind, blog posts or news items, with that topic tag ([[SRC-043-topic-tags-for-blog-posts#Closing round|SRC-043, Q1]]).
- **Given** the blog overview **then** it shows the topic tags in use as chips that narrow the list to one topic.
- **Given** any of these chips **then** it is a link with an address of its own and works without JavaScript ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).
- **Given** a visitor who reads the page in German **then** the chips show the German names.
- **Given** a news item without topic tags **then** its page shows no chips and no empty space for them.
- **Given** the page of an article **then** it shows no categories.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
