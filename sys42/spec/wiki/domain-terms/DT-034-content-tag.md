---
id: DT-034
type: domain-term
title: "content tag"
status: draft
created: 2026-11-25
updated: 2027-01-01
sources: ["[[SRC-014-categorised-results]]", "[[SRC-029-certification-body-profiles]]", "[[SRC-030-list-of-certification-bodies]]", "[[SRC-031-curriculum-downloads]]", "[[SRC-032-faq-page]]", "[[SRC-043-topic-tags-for-blog-posts]]", "[[SRC-044-members-page]]", "[[SRC-045-one-vocabulary-for-the-names-on-the-site]]", "[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-064-information-architecture-of-isaqb-org]]", "[[SRC-065-site-search-without-training-dates-and-synonyms]]", "[[SRC-071-events-page]]", "[[SRC-072-event-history]]"]
related: ["[[DT-036-site-search]]", "[[DT-032-module-page]]", "[[DT-035-curriculum-page]]", "[[DT-020-training-date]]", "[[DT-028-training-finder]]", "[[DT-030-provider-page]]", "[[STK-014-academic-partner]]", "[[DT-031-isaqb-terminology]]", "[[DT-002-isaqb-association]]", "[[DT-004-member]]", "[[FR-001-site-search]]", "[[FR-002-show-results-while-typing]]", "[[FR-003-show-all-results-on-a-results-page]]", "[[FR-004-rank-and-group-results]]", "[[FR-007-search-all-public-content]]", "[[FR-009-offer-a-page-per-curriculum-version]]", "[[DT-010-expert-level]]", "[[DT-038-home-page]]", "[[DT-040-certification-body-page]]", "[[FR-018-show-the-public-certification-body-page]]", "[[FR-020-show-the-list-of-certification-bodies]]", "[[FR-021-offer-a-downloads-page-for-documents]]", "[[DT-043-faq-entry]]", "[[FR-023-answer-frequent-questions-on-pages-of-their-own]]", "[[DT-045-topic-tag]]", "[[FR-042-show-the-public-members-page]]", "[[DT-047-site-vocabulary]]", "[[DT-048-glossary]]", "[[CC-001-information-architecture]]", "[[DT-055-event]]", "[[FR-073-show-upcoming-and-past-events]]", "[[FR-074-show-a-page-for-each-past-sag-edition]]"]
tags: ["domain-term", "atrium"]
aliases: []
translations: {de: "Inhalts-Tag"}
bounded-context: atrium
agreed: false
stereotype:
---

# content tag

**Definition.** A kind of public [[DT-027-atrium|atrium]] page. Every public page carries one or more content tags; exactly one of them is its **main tag**.

**In context.** The [[DT-036-site-search|site search]] shows each page once, grouped by its main tag; narrowing to a tag on the results page also includes pages that carry it as a further tag. Navigation, feeds or filters may use the tags later. The names visitors see, in every language, come from the [[DT-047-site-vocabulary|site vocabulary]]. The tags ([[SRC-064-information-architecture-of-isaqb-org#Decisions in the opening round|SRC-064]]):

| Content tag | Holds |
|---|---|
| Module | [[DT-032-module-page|Module pages]] of the Foundation Level and the Advanced Level modules, the [[DT-010-expert-level|Expert Level]] page, and [[DT-035-curriculum-page|curriculum pages]] |
| Training date | Upcoming [[DT-020-training-date|training dates]]. Not in the site search: the [[DT-028-training-finder|training finder]] finds them |
| Training provider | [[DT-030-provider-page|Provider pages]] |
| Certification body | [[DT-040-certification-body-page|Certification body pages]] |
| Academic partner | Pages of [[STK-014-academic-partner|academic partners]] |
| Glossary | The terms and references of the [[DT-048-glossary|glossary]]. The terms of the [[DT-031-isaqb-terminology|iSAQB terminology]] |
| FAQ | [[DT-043-faq-entry|FAQ entries]] |
| Blog article | Blog articles |
| News item | News items |
| Event | Conferences, meetups and other events. As long as they have no pages of their own, the search finds each under its heading on the Events page and links to that heading. Past SAG editions have a page each ([[FR-074-show-a-page-for-each-past-sag-edition|FR-074]]) |
| Page | Every page that fits no other tag, such as the [[DT-038-home-page|home page]], the overview pages, the page of the [[DT-028-training-finder|training finder]], the entry page and the graph of the glossary, the [[FR-020-show-the-list-of-certification-bodies|list of certification bodies]], the FAQ overview page ([[SRC-064-information-architecture-of-isaqb-org#Closing round|SRC-064, Q2]]), the legal pages, the contact page and the [[FR-021-offer-a-downloads-page-for-documents|downloads page]]. Also the pages on the [[DT-002-isaqb-association|association]]: board, working groups, statutes, and the list of [[DT-004-member|members]] ([[FR-042-show-the-public-members-page|FR-042]]) |

The downloads page also carries Module as a further tag.

**Distinguish from.** [[DT-045-topic-tag|Topic tags]] of blog posts and news items: the subjects of an article, not its kind. Member types: kinds of membership, not kinds of page. Never say bare "tag" or "category".
