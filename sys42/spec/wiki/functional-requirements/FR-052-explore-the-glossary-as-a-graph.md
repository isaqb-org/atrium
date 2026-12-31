---
id: FR-052
type: functional-requirement
title: Explore the glossary as a graph
status: draft
created: 2026-12-28
updated: 2026-12-28
sources: ["[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]"]
related: ["[[DT-048-glossary]]", "[[FR-049-glossary-of-software-architecture-terms-on-the-site]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[BB-001-glossary]]", "[[DT-050-glossary-graph]]", "[[DT-049-glossary-topic]]", "[[FR-050-look-up-a-glossary-term-on-a-page-of-its-own]]", "[[FR-051-browse-the-glossary-from-a-to-z-and-by-topic]]"]
tags: [functional-requirement, glossary]
stereotype: agile
level: story
parent: ["[[FR-049-glossary-of-software-architecture-terms-on-the-site]]"]
building-blocks: ["[[BB-001-glossary]]"]
priority: Could
lane: display
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Explore the glossary as a graph

## Story

As a **visitor** I want **to see the terms and references of the glossary as a graph**, so that **I see how the terms hang together and find related terms**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the entry page `/<lang>/glossary/` **then** a small [[DT-050-glossary-graph|glossary graph]] shows the term Software Architecture in the centre and the [[DT-049-glossary-topic|glossary topics]] around it. A line between two topics is thicker the more links run between their terms.
- **Given** the small graph **when** I select a topic **then** the page lists the most linked terms of that topic, and a button opens the full graph.
- **Given** the address `/<lang>/glossary/graph/` **then** the full graph of all terms and references fills the window below the header bar. The bar holds the way back to the entry page, a search field for terms and references, and the language switch. The page has a legend and two options: the glossary topic, and references on or off. It has no title band, newsletter band or footer, as brand guide 1.2 says (chapter 08).
- **Given** the full graph **then** it draws only the links that the definitions contain and the citations of references.
- **Given** a node **when** I drag it **then** it stays where I put it. **When** I select it **then** its entry opens beside the graph, with a link to its page ([[FR-050-look-up-a-glossary-term-on-a-page-of-its-own|FR-050]]).
- **Given** a graph **then** it arranges itself for about 2 seconds after loading and after a change of its options, and then stands still. After that it moves only while I drag a node. With "reduce motion" set it appears already arranged. Brand guide 1.2 allows this movement (chapter 09).
- **Given** the full graph **when** I use the keyboard alone **then** I reach the search field, the options and every button. The search field finds any term or reference and opens its entry. A node cannot be reached or moved by keyboard.
- **Given** a screen reader **then** each graph is announced as one picture with a short text, and the list ([[FR-051-browse-the-glossary-from-a-to-z-and-by-topic|FR-051]]) is the way to every entry.
- **Given** JavaScript switched off **then** the entry page shows the list ([[FR-051-browse-the-glossary-from-a-to-z-and-by-topic|FR-051]]), and the page of the full graph links to it ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
