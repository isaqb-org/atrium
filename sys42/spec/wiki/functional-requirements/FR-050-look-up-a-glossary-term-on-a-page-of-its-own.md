---
id: FR-050
type: functional-requirement
title: Look up a glossary term on a page of its own
status: draft
created: 2026-12-28
updated: 2027-01-02
sources: ["[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[DT-048-glossary]]", "[[FR-049-glossary-of-software-architecture-terms-on-the-site]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[BB-001-glossary]]", "[[DT-049-glossary-topic]]", "[[DT-050-glossary-graph]]", "[[FR-007-search-all-public-content]]", "[[FR-052-explore-the-glossary-as-a-graph]]", "[[GOAL-005-multilingual-platform]]", "[[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its]]", "[[CON-005-the-public-site-needs-no-consent-banner]]"]
tags: [functional-requirement, glossary]
stereotype: agile
level: story
parent: ["[[FR-049-glossary-of-software-architecture-terms-on-the-site]]"]
building-blocks: ["[[BB-001-glossary]]"]
priority: Should
lane: display
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Look up a glossary term on a page of its own

## Story

As a **visitor** I want **a page for every term of the glossary**, so that **I can read its definition, follow its links and pass its address on**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a term of the [[DT-048-glossary|glossary]] **then** it has a page of its own at `/<lang>/glossary/<term>/`, in English and in German.
- **Given** the page of a term **then** it shows the term's name, its definition, its name in the other language, its [[DT-049-glossary-topic|glossary topic]], the terms its definition links to, the terms that link to it, and the references it cites.
- **Given** a definition that shows a picture **then** the page of the term shows it, and the picture comes from the site itself ([[CON-005-the-public-site-needs-no-consent-banner|CON-005]], [[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its|DR-015]]).
- **Given** a reference of the glossary **then** it has a page at `/<lang>/glossary/references/<reference>/` that shows the reference and the terms that cite it.
- **Given** a language of the site other than English and German **then** the page of a term or reference shows the English text, with a visible note that it is missing in the page language.
- **Given** a definition that links another term **then** the link leads to that term's page on the site.
- **Given** the page of a term or reference **then** a link opens the [[DT-050-glossary-graph|glossary graph]] with this entry selected ([[FR-052-explore-the-glossary-as-a-graph|FR-052]]).
- **Given** the pages of terms and references **then** the site search finds them ([[FR-007-search-all-public-content|FR-007]]), and they work without JavaScript ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
