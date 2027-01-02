---
id: FR-077
type: functional-requirement
title: Show untranslated text in English with a note
status: draft
created: 2027-01-01
updated: 2027-01-02
sources: ["[[SRC-075-internationalisation-i18n]]", "[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[GOAL-005-multilingual-platform]]", "[[FR-076-switch-the-language-on-every-page]]", "[[FR-078-lead-from-a-translated-article-to-its-original]]", "[[ISS-019-when-does-a-page-count-as-not-translated]]", "[[ISS-018-what-happens-to-content-that-exists-only-in-german]]", "[[ISS-033-who-translates-content-that-is-missing-in-german]]", "[[DT-030-provider-page]]", "[[FR-081-show-a-blog-post-that-exists-in-one-language-only]]"]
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

# Show untranslated text in English with a note

## Story

As a **visitor** I want **to see the English text, with a note, when a page is not translated into my language**, so that **I can still read it and know why it is in English**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a page without a translation **when** I open it in my language **then** navigation, labels and footer are in my language, and the text of the page is in English ([[SRC-075-internationalisation-i18n#Decisions in the opening round|SRC-075]]).
- **Given** such a page **then** a note above the text says, in my language, that the page is not available in it yet and is shown in English.
- **Given** a type of page **then** one main field decides whether a page is translated, such as the description on a [[DT-030-provider-page|provider page]]. If only other fields are missing, the page counts as translated and shows no note ([[SRC-075-internationalisation-i18n#Closing round|SRC-075, Q5]]).
- **Given** a page that counts as not translated **then** it names the English page as the original for search engines and is not in the sitemap.
- **Given** such a page **then** its English text is marked as English in the page's code, so that screen readers pronounce it correctly.
- **Given** a translation is added later **then** the page shows it at the same address, and the note disappears.
- **Given** a page written by iSAQB, such as a news item **then** it is published only if it exists in English ([[SRC-075-internationalisation-i18n#Closing round|SRC-075, Q3]]). A blog post is the exception: it may exist in one language only, whichever it is ([[FR-081-show-a-blog-post-that-exists-in-one-language-only|FR-081]], [[SRC-077-decisions-of-the-product-owner-on-2027-01-02#Closing round|SRC-077, Q1]]).

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
