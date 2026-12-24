---
id: DT-045
type: domain-term
title: topic tag
status: draft
created: 2026-12-24
updated: 2026-12-24
sources: ["[[SRC-043-topic-tags-for-blog-posts]]"]
related: ["[[DT-034-content-tag]]", "[[FR-039-tag-articles-from-one-list]]", "[[FR-040-show-the-topic-tags-of-an-article]]", "[[DT-033-content-contributor]]", "[[DT-008-foundation-level]]", "[[DT-009-advanced-level]]", "[[DT-011-advanced-level-module]]", "[[STK-007-editorial-team]]", "[[STK-012-product-owner]]"]
tags: ["domain-term", "atrium"]
aliases: ["blog category", "blog tag"]
translations: {}
bounded-context: atrium
agreed: false
stereotype:
---

# topic tag

**Definition.** A word from a predefined list that says what a blog post or news item is about.

**In context.** The list holds three kinds of topic tags:

| Kind | Examples |
|---|---|
| CPSA level | [[DT-008-foundation-level|Foundation Level]], [[DT-009-advanced-level|Advanced Level]] |
| [[DT-011-advanced-level-module|Advanced Level module]] | SWARC4AI, REQ4ARC, DDD |
| Theme | AI |

A theme is on the list only if at least two blog posts use it. Where a module and a theme mean nearly the same, only the module is on the list. Names of people and words that fit almost every post, such as "Software Architecture", are not topic tags. An article about a module does not also carry the tag of its level: every module belongs to the Advanced Level ([[SRC-043-topic-tags-for-blog-posts#Closing round|SRC-043, Q2]]). Blog posts and news items have no categories: the CPSA level is a topic tag like any other.

The [[STK-012-product-owner|product owners]] approve the first list. After that, the [[STK-007-editorial-team|editorial team]] decides on new topic tags ([[SRC-043-topic-tags-for-blog-posts#Closing round|SRC-043, Q4]]).

**Distinguish from.** [[DT-034-content-tag|Content tag]]: the kind of a page, such as "News and articles". FAQ topic: a heading on the FAQ overview page.
