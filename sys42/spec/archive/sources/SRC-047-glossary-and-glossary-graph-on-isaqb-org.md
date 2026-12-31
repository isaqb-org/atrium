---
id: SRC-047
type: source
title: Glossary and glossary graph on isaqb.org
status: captured
created: 2026-12-28
updated: 2026-12-28
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/glossary-graph.md"
captured: 2026-12-28
sha256: 4d2c2cf4b2b3025d2e0fcbbef26e2306a5a52f9a9ea5bbb9ba577e5d66bfa58a
captured-pages: ["[[BB-001-glossary]]", "[[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo]]", "[[DT-048-glossary]]", "[[DT-049-glossary-topic]]", "[[DT-050-glossary-graph]]", "[[EIF-010-glossary-repository]]", "[[FR-049-glossary-of-software-architecture-terms-on-the-site]]", "[[FR-050-look-up-a-glossary-term-on-a-page-of-its-own]]", "[[FR-051-browse-the-glossary-from-a-to-z-and-by-topic]]", "[[FR-052-explore-the-glossary-as-a-graph]]", "[[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh]]", "[[RDM-008-glossary-pages-and-glossary-graph]]", "[[STK-015-glossary-working-group]]", "[[DT-031-isaqb-terminology]]", "[[CON-001-atrium-lives-under-the-isaqb-org-domain]]", "[[CTX-001-atrium-context]]", "[[DT-034-content-tag]]", "[[DT-036-site-search]]", "[[DT-043-faq-entry]]", "[[DT-047-site-vocabulary]]", "[[EIF-001-public-isaqb-org]]", "[[FR-001-site-search]]", "[[FR-006-find-a-page-by-an-alias]]", "[[FR-047-use-one-name-for-each-part-of-the-site]]", "[[GOAL-002-excellent-usability]]", "[[GOAL-005-multilingual-platform]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[RDM-003-complete-site-search]]", "[[STK-007-editorial-team]]"]
---

# Glossary and glossary graph on isaqb.org

Note by Claude on a conversation with GernotS: the iSAQB glossary of software architecture terms as pages of the site, with a graph of its terms and references, and a new name for the site's list of iSAQB's own words.

## Closing round
1. Is the file of DT-031 renamed? → Yes, to [[DT-031-isaqb-terminology]].
2. Which pages carry the content tag "Glossary"? → The pages of the glossary and the terms of the iSAQB terminology, together.
3. Is looking up a term of software architecture a core task? → Yes.
4. Does CON-001 still name the iSAQB terminology as an example of a subdomain? → No.
5. How does the glossary appear in site languages other than English and German? → As content written by others: in English, with a visible note.
6. Is the glossary working group a stakeholder? → Yes, see [[STK-015-glossary-working-group]].
7. Has the working group agreed to build the export file, and where does a release publish it? → Open. One Issue for the working group, see [[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh]]. Proposed place: a file of the release on GitHub.
8. How is the full graph used by keyboard and with a screen reader? → The search field and the buttons work by keyboard and open any entry. The list is the way for screen readers. Nodes need not be reachable by keyboard.
9. What becomes of the open point about the brand guide? → Resolved as far as possible now: version 1.2 of the guide names the graph as the second thing that moves on its own, and the page of the full graph as the one page with the header bar only.

## Decisions in the opening round
- A new epic with three stories asks for the glossary on the site: a page for every term, the list from A to Z and by topic, and the graph.
- The architecture page is a building block "Glossary", because the site gets scripts of its own for the graph.
- The glossary repository is a neighbour of its own. public.isaqb.org keeps the HTML file and the PDF, and atrium holds no copy of them.
- The site reads the released export file at every build, as it does for the curricula. It holds no copy that a pull request renews.
- Three new domain terms: glossary, glossary topic and glossary graph. "Term" and "reference" get no domain term of their own.
- Priorities: Should for the epic, the pages of the terms and the list, Could for the graph. All are in a roadmap entry of their own, after the first production release, without a date.
- Before the capture: the public glossary gets the name "iSAQB terminology", with the address `/<lang>/terminology/`, and does not become part of the FAQ. "Glossary" and the address `/<lang>/glossary/` belong to the glossary of software architecture terms. The brand guide gets a version 1.2 for the graph that moves.
