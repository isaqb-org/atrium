---
id: FR-039
type: functional-requirement
title: Tag articles from one list
status: draft
created: 2026-12-24
updated: 2026-12-24
sources: ["[[SRC-043-topic-tags-for-blog-posts]]"]
related: ["[[DT-045-topic-tag]]", "[[FR-040-show-the-topic-tags-of-an-article]]", "[[DT-033-content-contributor]]", "[[DT-039-site-repository]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, blog]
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

# Tag articles from one list

## Story

As a [[DT-033-content-contributor|content contributor]] I want **to choose the topic tags of an article from one list**, so that **articles on the same topic carry the same tag and readers find them together**.

An article is a blog post or a news item.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a blog post without a [[DT-045-topic-tag|topic tag]] **when** the site is built **then** the build stops and names the file.
- **Given** a news item without a topic tag **when** the site is built **then** the build accepts it.
- **Given** an article with a topic tag that is not on the list **when** the site is built **then** the build stops and names the file and the tag.
- **Given** the list **then** it holds an English and a German name for each topic tag ([[SRC-043-topic-tags-for-blog-posts#Closing round|SRC-043, Q3]]).
- **Given** an article in English and German **then** its topic tags are set once, in the English file, and apply to both versions.
- **Given** a new topic tag **when** a pull request adds it to the list and to an article **then** the build accepts both.
- **Given** an article that still has the field `categories` **when** the site is built **then** the build stops and names the file.
- **Given** the blog posts taken over from today's site **then** each has at least one topic tag from the list ([atrium#74](https://github.com/isaqb-org/atrium/issues/74)).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
