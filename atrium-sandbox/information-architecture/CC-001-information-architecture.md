---
id: CC-001
type: crosscutting-concept
title: Information architecture
status: draft
created: 2026-12-26
updated: 2026-12-31
sources: []
related: ["[[DT-038-home-page]]", "[[DT-032-module-page]]", "[[DT-036-site-search]]", "[[DT-045-topic-tag]]", "[[STK-004-certification-prospect]]", "[[ISS-008-core-tasks-for-alumni-members-and-employers]]"]
tags: [crosscutting-concept]
category: user-experience
applies-to: []
drivers: ["[[GOAL-002-excellent-usability]]", "[[GOAL-004-clear-path-to-certification]]", "[[FR-001-site-search]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[FR-039-tag-articles-from-one-list]]"]
decisions: ["[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[DR-008-keep-addresses-in-english-in-every-language]]"]
state: target
superseded-by:
---

# Information architecture

> follows [[arc42]] (section 8)

## Concept

The information architecture is how isaqb.org groups, labels, navigates and
searches its content. It applies to every page in every language. The
structure is the same in all languages; only the labels differ.

**Structure.** The site follows the
[[STK-004-certification-prospect|certification prospect]] first.

| Place | Holds |
|---|---|
| Header | Certifications, Trainings, Partners, Events. Each is a plain link to its overview page, with no drop-down |
| More panel | "Help and documents" (FAQ, Contact, Downloads, CPSA Glossary), "Stay up to date" (News, Blog, Newsletter), Log in |
| Footer | About us with its four pages, the legal pages, the brand guide, the quality page; in the bar, Status (external, `https://status.isaqb.org`) left of Log in |
| Every page | Search, language switch, breadcrumb below the home page |

**Overview pages.** An overview page opens with a short introduction and a
few facts. It then gives each sub-page one line that says when to go there.

**Breadcrumb.** The breadcrumb follows the content tree, not the address.
Provider profiles (`/isaqbproviders/`) sit under Trainings. Certification
body profiles (`/partner/`) sit under Certifications.

**Content types and facets.**

| Content type | Facets |
|---|---|
| Training date | level, module, training format, language, country, city, month, provider |
| Module | area of competence, code, credit points |
| Article | [[DT-045-topic-tag\|topic tag]], date |
| FAQ entry | topic |

The module code (e.g. DDD) links a module page to its training dates, its
FAQ entries and its articles.

**Labels.** Each concept has one label in each language. The same label
appears in the menu, the breadcrumb, the page title and the search groups.

**Search.** [[DT-036-site-search|Search]] groups results by content type,
in this order: modules, pages, training dates, FAQ answers, glossary,
training providers, academic partners, certification bodies, blog articles,
news items.

**Addresses.** Every address starts with its language and uses English
words. Today's addresses keep working through redirects.

**Verification.** A text-only tree test of the core tasks of
[[GOAL-002-excellent-usability]] checks the structure before the launch.

> [!note] Open points
> The open decisions are tracked in
> [atrium#85](https://github.com/isaqb-org/atrium/issues/85) and its
> sub-issues: P1 to P5.
