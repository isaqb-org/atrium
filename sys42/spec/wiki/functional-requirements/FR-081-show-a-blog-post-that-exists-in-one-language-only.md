---
id: FR-081
type: functional-requirement
title: Show a blog post that exists in one language only
status: draft
created: 2027-01-02
updated: 2027-01-02
sources: ["[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[FR-077-show-untranslated-text-in-english-with-a-note]]", "[[FR-078-lead-from-a-translated-article-to-its-original]]", "[[FR-076-switch-the-language-on-every-page]]", "[[STK-007-editorial-team]]", "[[ISS-018-what-happens-to-content-that-exists-only-in-german]]", "[[ISS-033-who-translates-content-that-is-missing-in-german]]", "[[GOAL-005-multilingual-platform]]", "[[STK-012-product-owner]]"]
tags: [functional-requirement, languages]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: display
order:
goal: ["[[GOAL-005-multilingual-platform]]"]
delivery:
delivery-checked:
---

# Show a blog post that exists in one language only

## Story

As a **visitor** I want **every blog post in the blog of my language, also a post that exists in another language only**, so that **I find every post, whichever language its author chose**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a blog post that exists in one language only, English or another **then** the blog of every language lists it ([[SRC-077-decisions-of-the-product-owner-on-2027-01-02#Decisions in the opening round|SRC-077]]).
- **Given** such a post in the blog of another language **then** the list marks it with the language of its text.
- **Given** the page of such a post in another language **then** navigation, labels and footer are in the language of the page, and the text of the post is the original.
- **Given** such a page **then** a note above the text says, in the language of the page, which language the post is written in.
- **Given** such a page **then** it names the page in the language of the post as the original for search engines and is not in the sitemap. Its code marks the text with the language of the post, so that screen readers pronounce it correctly ([[SRC-077-decisions-of-the-product-owner-on-2027-01-02#Closing round|SRC-077, Q2]]).
- **Given** a translation is added later **then** the page shows it at the same address, and the note disappears.
- **Given** a translation that a machine made **then** a note above its text says so, in the language of the page, and links to the original ([[SRC-077-decisions-of-the-product-owner-on-2027-01-02#Closing round|SRC-077, Q4]]).

Authors and the [[STK-007-editorial-team|editorial team]] can have reasons to publish a post in one language only. For a post in English only, this is the rule of [[FR-077-show-untranslated-text-in-english-with-a-note|FR-077]]. Here it holds in both directions: a post in German only also shows in German on a page of a third language. The rule holds for blog posts only: a news item still needs an English version ([[SRC-077-decisions-of-the-product-owner-on-2027-01-02#Closing round|SRC-077, Q1]]). The [[STK-012-product-owner|product owner]] decides post by post which post gets a translation by a machine ([[ISS-033-who-translates-content-that-is-missing-in-german|ISS-033]]).

On 2027-01-02, 24 blog posts existed in English only ([[ISS-033-who-translates-content-that-is-missing-in-german|ISS-033]]) and ten in German only. The ten are on the former isaqb.org and not yet on the new site.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
