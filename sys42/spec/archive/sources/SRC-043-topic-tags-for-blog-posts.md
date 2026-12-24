---
id: SRC-043
type: source
title: Topic tags for blog posts
status: captured
created: 2026-12-24
updated: 2026-12-24
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/topic-tags-for-blog-posts.md"
captured: 2026-12-24
sha256: ccee9058239b5e9c35cd5c2c2c81cfa38fb8c6003a1fb61720c27f5361c9f795
captured-pages: ["[[DT-045-topic-tag]]", "[[FR-039-tag-articles-from-one-list]]", "[[FR-040-show-the-topic-tags-of-an-article]]", "[[DT-034-content-tag]]", "[[DT-033-content-contributor]]", "[[FR-030-share-an-article-on-a-social-network]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[STK-007-editorial-team]]"]
---

# Topic tags for blog posts

Note: blog posts get topic tags instead of categories, shown as chips, and the existing posts are tagged anew.

## Closing round
1. What happens when someone clicks a chip? → It opens the list of all articles with that topic tag. The blog overview shows the topic tags as filter chips.
2. Does a post about a module also get the tag of its level? → No. The level tag is only for posts about the level itself.
3. How do the topic tags work in German? → The list holds an English and a German name for each. They are set once, in the English file, and apply to both versions.
4. Who decides on the list? → The product owners approve the first list and the table for the existing posts. After that, the editorial team decides on new topic tags.
5. Where does the cleanup task go? → Into a GitHub issue, [atrium#74](https://github.com/isaqb-org/atrium/issues/74). Claude drafts the list and the table, the product owners review them.
6. What came out of the review? → The product owner approved the list and the table on 2026-12-24 ([atrium#74](https://github.com/isaqb-org/atrium/issues/74)). Skill areas are a fourth kind of topic tag, only for articles that are not about one module. A theme needs at least two articles, blog posts or news items, instead of two blog posts. Atrium links to the list in the site repository and holds no copy.

## Decisions in the opening round
- The list of topic tags is binding: a topic tag that is not on it stops the site build.
- News items use the same field, list and template. Only blog posts must have a topic tag.
- The list holds CPSA levels, modules and themes. It holds no names of people and no words that fit almost every post. A theme needs at least two blog posts.
- The list and the table are prepared before the final import. The switch follows after it, with priority Should, and the release does not wait for it.
