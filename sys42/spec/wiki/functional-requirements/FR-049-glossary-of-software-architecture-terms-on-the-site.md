---
id: FR-049
type: functional-requirement
title: Glossary of software architecture terms on the site
status: draft
created: 2026-12-28
updated: 2026-12-28
sources: ["[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]"]
related: ["[[DT-048-glossary]]", "[[DT-050-glossary-graph]]", "[[DT-049-glossary-topic]]", "[[DT-031-isaqb-terminology]]", "[[EIF-010-glossary-repository]]", "[[EIF-001-public-isaqb-org]]", "[[BB-001-glossary]]", "[[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo]]", "[[RDM-008-glossary-pages-and-glossary-graph]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[FR-007-search-all-public-content]]", "[[GOAL-005-multilingual-platform]]", "[[STK-015-glossary-working-group]]", "[[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh]]"]
tags: [functional-requirement, glossary]
stereotype: agile
level: epic
parent: []
building-blocks: ["[[BB-001-glossary]]"]
priority: Should
lane: backbone
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Glossary of software architecture terms on the site

## Story

As a **visitor** I want **the glossary of software architecture terms as pages of the site, with a graph of its terms**, so that **I can look up a term, pass its address on and see how the terms hang together**.

**PROBLEM / GOAL**

Today the site has one page that links to an HTML file and a PDF on [[EIF-001-public-isaqb-org|public.isaqb.org]]. A term has no address of its own, the site search finds no term, and the links between the terms cannot be seen. The [[DT-048-glossary|glossary]] gets these pages in the site's layout:

| Page | Address | Requirement |
|---|---|---|
| Entry page with the small [[DT-050-glossary-graph|glossary graph]] and the list from A to Z | `/<lang>/glossary/` | [[FR-051-browse-the-glossary-from-a-to-z-and-by-topic|FR-051]], [[FR-052-explore-the-glossary-as-a-graph|FR-052]] |
| A term | `/<lang>/glossary/<term>/` | [[FR-050-look-up-a-glossary-term-on-a-page-of-its-own|FR-050]] |
| A reference | `/<lang>/glossary/references/<reference>/` | [[FR-050-look-up-a-glossary-term-on-a-page-of-its-own|FR-050]] |
| The full glossary graph | `/<lang>/glossary/graph/` | [[FR-052-explore-the-glossary-as-a-graph|FR-052]] |

`/glossary/` is the short address and leads to `/en/glossary/`. Today's page `/service/cpsa-glossary/` and its German twin redirect to the entry page ([[FR-031-keep-today-s-page-addresses-urls-working|FR-031]]). `graph` and `references` are names no term may have.

**Language.** English and German, the languages the glossary is written in. In every other language of the site its pages show the English text, with a visible note that it is missing in the page language ([[GOAL-005-multilingual-platform|GOAL-005]]).

**Success metric(s).** Every term and reference of the current glossary release has a page on the site in English and in German. The site build checks this.

**Scope.** in: the entry page, the pages of terms and references, the list, the small and the full glossary graph · out: writing or changing a definition, which the [[STK-015-glossary-working-group|glossary working group]] does in the [[EIF-010-glossary-repository|glossary repository]]; the HTML file and the PDF, which stay on public.isaqb.org; the [[DT-031-isaqb-terminology|iSAQB terminology]].

## Hierarchy

- **Parent:** none (epic).
- **Children:** projected from the `parent:` backlinks.

> [!note] Open points
> None.
