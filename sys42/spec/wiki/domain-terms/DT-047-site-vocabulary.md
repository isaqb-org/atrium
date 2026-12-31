---
id: DT-047
type: domain-term
title: site vocabulary
status: draft
created: 2026-12-28
updated: 2026-12-31
sources: ["[[SRC-045-one-vocabulary-for-the-names-on-the-site]]", "[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-064-information-architecture-of-isaqb-org]]", "[[SRC-065-site-search-without-training-dates-and-synonyms]]", "[[SRC-066-search-aliases-other-words-visitors-use]]"]
related: ["[[FR-047-use-one-name-for-each-part-of-the-site]]", "[[DT-031-isaqb-terminology]]", "[[DT-034-content-tag]]", "[[DT-045-topic-tag]]", "[[DT-039-site-repository]]", "[[STK-012-product-owner]]", "[[STK-007-editorial-team]]", "[[DT-027-atrium]]", "[[CC-001-information-architecture]]", "[[DT-054-search-alias]]", "[[FR-068-find-a-page-by-an-alias]]"]
tags: [domain-term, atrium]
aliases: []
translations: {de: "Website-Vokabular"}
bounded-context: atrium
agreed: false
stereotype:
---

# site vocabulary

**Definition.** The list of the names [[DT-027-atrium|atrium]] uses for the parts of its public site, with one name per concept and language.

**In context.** The menu, the footer, the breadcrumb, the titles of the pages in the menu and the groups of the search results take their names from it ([[FR-047-use-one-name-for-each-part-of-the-site|FR-047]]). Examples: "Exams" (German "Prüfungen"), "Training providers" ("Trainingsanbieter").

The [[STK-012-product-owner|product owners]] approve the first list. After that, the [[STK-007-editorial-team|editorial team]] decides on the names ([atrium#93](https://github.com/isaqb-org/atrium/issues/93)). A part of the site can have [[DT-054-search-alias|search aliases]] in the list, next to its name. The list itself is a file in the [[DT-039-site-repository|site repository]]. Atrium holds the rules, not a copy of the list.

**Distinguish from.** [[DT-031-isaqb-terminology|iSAQB terminology]]: explains iSAQB's own terms to visitors. [[DT-034-content-tag|Content tag]]: says which kinds of pages exist, the site vocabulary says what they are called. [[DT-045-topic-tag|Topic tag]]: the subject of an article, from a list of its own. Texts of buttons, forms and error messages are not part of it.
