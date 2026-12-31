---
id: SRC-064
type: source
title: Information architecture of isaqb.org
status: captured
created: 2026-12-31
updated: 2026-12-31
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/information-architecture/information-architecture.md"
captured: 2026-12-31
sha256: c8e30cd256107e659f50c7b59419756e068e417f59a389d7d61216caca116163
captured-pages: ["[[DR-014-keep-the-information-architecture-s-master-in-the-site-repos]]", "[[CC-001-information-architecture]]", "[[FR-065-show-the-information-architecture-at-isaqb-org-ia]]", "[[FR-066-link-modules-training-dates-and-faq-answers-to-each-other]]", "[[DT-034-content-tag]]", "[[DT-035-curriculum-page]]", "[[DT-045-topic-tag]]", "[[DT-039-site-repository]]", "[[DT-047-site-vocabulary]]", "[[FR-009-offer-a-page-per-curriculum-version]]", "[[FR-021-offer-a-downloads-page-for-documents]]", "[[FR-042-show-the-public-members-page]]", "[[FR-023-answer-frequent-questions-on-pages-of-their-own]]", "[[FR-001-site-search]]", "[[FR-002-show-results-while-typing]]", "[[FR-004-rank-and-group-results]]", "[[FR-005-tolerate-typos-and-spellings]]", "[[FR-007-search-all-public-content]]", "[[ISS-031-which-special-addresses-does-isaqb-org-need]]", "[[ISS-032-how-does-the-search-handle-incomplete-input-and-weigh-result]]", "[[RDM-003-complete-site-search]]", "[[FR-020-show-the-list-of-certification-bodies]]"]
---

# Information architecture of isaqb.org

Snapshot of the page isaqb.org/ia with its site map: audiences, content, navigation, labels, search and address rules of isaqb.org.

## Closing round
1. Where do Events appear among the search groups? → After training dates.
2. In which group are the overview pages found: training finder, FAQ overview, glossary entry page, list of certification bodies? → "Pages".
3. What priority do [[FR-065-show-the-information-architecture-at-isaqb-org-ia|FR-065]] and [[FR-066-link-modules-training-dates-and-faq-answers-to-each-other|FR-066]] get? → Should for both. The first release does not wait for [[FR-066-link-modules-training-dates-and-faq-answers-to-each-other|FR-066]].
4. Does the search tolerate a typo in a word that is still being typed? → Yes, with the number of typos allowed for the letters typed so far.
5. When are the search weights tuned, and does that close [[ISS-032-how-does-the-search-handle-incomplete-input-and-weigh-result|ISS-032]]? → After the launch, with the fixed list of typical queries. [[ISS-032-how-does-the-search-handle-incomplete-input-and-weigh-result|ISS-032]] is closed.

## Decisions in the opening round
- atrium holds only the lasting rules. The full information architecture stays in the site repository ([[DR-014-keep-the-information-architecture-s-master-in-the-site-repos|DR-014]]).
- The FAQ gets six topics: Certifications, Exams, Credit points, Trainings, Membership, About us. Questions and answers are reworded or slightly extended where the topic no longer names the CPSA level.
- The search groups follow the page: blog articles and news items are separate, "Pages" replaces "Organisation".
- Modules and curricula form one search group, "Modules". The page per curriculum version ([[FR-009-offer-a-page-per-curriculum-version|FR-009]]) stays required.
- Events are searchable from the start, today by the headings of the Events page, later also by event pages of their own.
