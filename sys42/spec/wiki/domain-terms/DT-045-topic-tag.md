---
id: DT-045
type: domain-term
title: topic tag
status: draft
created: 2026-12-24
updated: 2026-12-31
sources: ["[[SRC-043-topic-tags-for-blog-posts]]", "[[SRC-045-one-vocabulary-for-the-names-on-the-site]]", "[[SRC-064-information-architecture-of-isaqb-org]]"]
related: ["[[DT-034-content-tag]]", "[[FR-039-tag-articles-from-one-list]]", "[[FR-040-show-the-topic-tags-of-an-article]]", "[[DT-033-content-contributor]]", "[[DT-008-foundation-level]]", "[[DT-009-advanced-level]]", "[[DT-011-advanced-level-module]]", "[[DT-039-site-repository]]", "[[STK-007-editorial-team]]", "[[STK-012-product-owner]]", "[[DT-047-site-vocabulary]]", "[[CC-001-information-architecture]]"]
tags: ["domain-term", "atrium"]
aliases: ["blog category", "blog tag"]
translations: {}
bounded-context: atrium
agreed: false
stereotype:
---

# topic tag

**Definition.** A word from a predefined list that says what a blog post or news item is about.

**In context.** The list holds four kinds of topic tags:

| Kind | Examples |
|---|---|
| CPSA level | [[DT-008-foundation-level|Foundation Level]], [[DT-009-advanced-level|Advanced Level]] |
| [[DT-011-advanced-level-module|Advanced Level module]] | SWARC4AI, REQ4ARC, DDD |
| Theme | AI, Event |
| Skill area of the Advanced Level | Methodology, Technology, Communication |

The list itself is the file [content/topic-tags.yml](https://forgejo.isaqb.org/atrium/isaqb.org-site/src/branch/main/content/topic-tags.yml) in the [[DT-039-site-repository|site repository]]. Atrium holds the rules, not a copy of the list.

A theme is on the list only if at least two articles use it. An article is a blog post or a news item. A skill area is only for articles that are not about one module ([[SRC-043-topic-tags-for-blog-posts#Closing round|SRC-043, Q6]]). Where a module and a theme mean nearly the same, only the module is on the list. Names of people and words that fit almost every post, such as "Software Architecture", are not topic tags. An article about a module does not also carry the tag of its level: every module belongs to the Advanced Level ([[SRC-043-topic-tags-for-blog-posts#Closing round|SRC-043, Q2]]). Blog posts and news items have no categories: the CPSA level is a topic tag like any other.

The [[STK-012-product-owner|product owners]] approve the first list. After that, the [[STK-007-editorial-team|editorial team]] decides on new topic tags ([[SRC-043-topic-tags-for-blog-posts#Closing round|SRC-043, Q4]]).

**Distinguish from.** [[DT-034-content-tag|Content tag]]: the kind of a page, such as "Blog article". FAQ topic: a heading on the FAQ overview page. [[DT-047-site-vocabulary|Site vocabulary]]: the names of the parts of the site.
