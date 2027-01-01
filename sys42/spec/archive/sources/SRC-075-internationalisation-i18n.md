---
id: SRC-075
type: source
title: Internationalisation (i18n)
status: captured
created: 2027-01-01
updated: 2027-01-01
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/i18n.md"
captured: 2027-01-01
sha256: e2bf88b41edf00d725acdd2b2edf22c39874bd3fe4b47c2eff311b1a3f8d925c
captured-pages: ["[[FR-076-switch-the-language-on-every-page]]", "[[FR-077-show-untranslated-text-in-english-with-a-note]]", "[[FR-078-lead-from-a-translated-article-to-its-original]]", "[[FR-079-link-to-the-version-in-the-visitor-s-language]]", "[[FR-080-list-the-outdated-translations]]", "[[FR-037-show-the-results-of-the-automated-checks]]", "[[FR-023-answer-frequent-questions-on-pages-of-their-own]]", "[[STK-007-editorial-team]]", "[[GOAL-005-multilingual-platform]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[ISS-018-what-happens-to-content-that-exists-only-in-german]]", "[[ISS-019-when-does-a-page-count-as-not-translated]]", "[[ISS-020-how-do-editors-notice-outdated-translations]]", "[[ISS-021-simplified-or-traditional-chinese]]", "[[ISS-023-which-language-version-does-a-link-point-to]]", "[[ISS-033-who-translates-content-that-is-missing-in-german]]"]
---

# Internationalisation (i18n)

Collection note on languages: what an i18n concept has to cover, the languages of provider profiles, and a language switcher on every page.

## Closing round
1. Which priority do the switcher, the note and the link to the original have? → Must.
2. Who translates what is missing in German? → The editorial team translates the news and the FAQ entry, blog posts only on request. The 12 posts with a German original elsewhere need no translation.
3. May content exist only in German? → No, every page needs an English version.
4. Which language does a link point to? → Pages: always the visitor's language. Documents: the page's language if it exists, otherwise English.
5. When does a page count as not translated? → When its main text is missing. Each page type names one main field.
6. How do editors notice outdated translations? → Each translation records its English version, and the build lists those that are behind. The page "Site Metrics" shows their number with links to the pages, below its existing tables.
7. Drop the question whether Chinese would be Simplified or Traditional? → Yes.
8. Does the link to an article's original (FR-078) have to be in the first release? → No.
9. Which priority does the rule for links (FR-079) have? → Must.

## Decisions in the opening round
- The language switcher always stays on the same page. Without a translation, the page opens with navigation in the chosen language, the English text and a note.
- The note links to the original of a translated article when the original is in the language of the page.
