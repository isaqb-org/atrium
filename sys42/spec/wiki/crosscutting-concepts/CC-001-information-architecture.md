---
id: CC-001
type: crosscutting-concept
title: Information architecture
status: draft
created: 2026-12-31
updated: 2027-01-01
sources: ["[[SRC-064-information-architecture-of-isaqb-org]]", "[[SRC-070-no-literature-page]]", "[[SRC-071-events-page]]", "[[SRC-076-information-architecture-of-isaqb-org-version-1-1]]"]
related: ["[[GOAL-002-excellent-usability]]", "[[GOAL-004-clear-path-to-certification]]", "[[FR-001-site-search]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[FR-065-show-the-information-architecture-at-isaqb-org-ia]]", "[[DT-047-site-vocabulary]]", "[[DT-034-content-tag]]", "[[DT-045-topic-tag]]", "[[DT-036-site-search]]", "[[DT-043-faq-entry]]", "[[DT-039-site-repository]]", "[[FR-047-use-one-name-for-each-part-of-the-site]]", "[[FR-066-link-modules-training-dates-and-faq-answers-to-each-other]]", "[[STK-012-product-owner]]", "[[FR-069-show-both-kinds-of-partner-on-one-page]]", "[[FR-072-point-to-the-curricula-instead-of-recommending-books]]", "[[FR-073-show-upcoming-and-past-events]]", "[[FR-042-show-the-public-members-page]]"]
tags: [crosscutting-concept]
category: user-experience
applies-to: []
drivers: []
decisions: ["[[DR-014-keep-the-information-architecture-s-master-in-the-site-repos]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[DR-008-keep-addresses-in-english-in-every-language]]"]
state: target
superseded-by:
---

# Information architecture

> follows [[arc42]] (section 8)

## Concept

The information architecture is the structure behind the pages of isaqb.org: how content is grouped, labelled, linked, searched and addressed. The full version, with site map, content inventory and labels, is the page isaqb.org/ia ([[DR-014-keep-the-information-architecture-s-master-in-the-site-repos|DR-014]]). These rules last:

- **The [[STK-004-certification-prospect|certification prospect]] drives the header.** Association topics, the [[FR-042-show-the-public-members-page|members page]] among them, are in the footer and below "About us", not in the header or the More panel.
- **Header entries are plain links to overview pages**, without drop-downs. An overview page says in one line per entry when to go there.
- **The structure is the same in every language.** Only the labels differ.
- **One concept, one label**, from the [[DT-047-site-vocabulary|site vocabulary]] ([[FR-047-use-one-name-for-each-part-of-the-site|FR-047]]).
- **The breadcrumb follows the content tree, not the address.** Provider profiles are below Trainings and certification bodies below Certifications, although their addresses say `/isaqbproviders/` and `/partner/`.
- **The module code is the shared key.** A code such as DDD connects a [[DT-032-module-page|module page]] with its [[DT-020-training-date|training dates]], its curriculum versions, its [[DT-043-faq-entry|FAQ entries]] and the articles about it. Module codes are [[DT-045-topic-tag|topic tags]].
- **Search has the same rank as the navigation** ([[FR-001-site-search|FR-001]]).
- **An address starts with its language and uses English words** in lower case with hyphens ([[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]], [[DR-008-keep-addresses-in-english-in-every-language|DR-008]]). An address changes only together with a redirect ([[FR-031-keep-today-s-page-addresses-urls-working|FR-031]]).
- **No books and no literature list.** Each [[DT-012-curriculum|curriculum]] has its own references, and two FAQ entries point there ([[FR-072-point-to-the-curricula-instead-of-recommending-books|FR-072]], [atrium#92](https://github.com/isaqb-org/atrium/issues/92)).

The [[STK-012-product-owner|product owners]] decide on major changes. Still open, each in its GitHub issue: [Modules below Advanced Level](https://github.com/isaqb-org/atrium/issues/86), [the "CPSA" prefix in labels](https://github.com/isaqb-org/atrium/issues/87), [Events in the header](https://github.com/isaqb-org/atrium/issues/88) (they stay there for now, [[SRC-071-events-page#Closing round|SRC-071, Q4]]), [the name of the help hub](https://github.com/isaqb-org/atrium/issues/89) and [two empty pages](https://github.com/isaqb-org/atrium/issues/90).
