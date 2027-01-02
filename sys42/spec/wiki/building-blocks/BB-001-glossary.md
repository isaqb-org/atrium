---
id: BB-001
type: building-block
title: Glossary
status: draft
created: 2026-12-28
updated: 2027-01-02
sources: ["[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[DT-048-glossary]]", "[[DT-050-glossary-graph]]", "[[DT-049-glossary-topic]]", "[[DT-039-site-repository]]", "[[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh]]"]
tags: [building-block, glossary]
parent:
drivers: ["[[FR-049-glossary-of-software-architecture-terms-on-the-site]]", "[[FR-050-look-up-a-glossary-term-on-a-page-of-its-own]]", "[[FR-051-browse-the-glossary-from-a-to-z-and-by-topic]]", "[[FR-052-explore-the-glossary-as-a-graph]]", "[[QR-002-every-javascript-feature-has-a-fallback]]"]
decisions: ["[[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its]]"]
uses: ["[[EIF-010-glossary-repository]]"]
location:
state: target
superseded-by:
---

# Glossary

> follows [[arc42]] (section 5, black box)

## Purpose / Responsibility

Builds the pages of the [[DT-048-glossary|glossary]] from the export file of the [[EIF-010-glossary-repository|glossary repository]], and draws the [[DT-050-glossary-graph|glossary graph]] in the browser.

## Interfaces

- **Needs:** the export file of the latest glossary release, read at every build ([[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo|DR-010]]).
- **Offers:** the entry page, a page for every term and reference, and the page of the full graph, at the addresses of [[FR-049-glossary-of-software-architecture-terms-on-the-site|FR-049]]. It also serves the pictures of the definitions, each at an address of its own ([[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its|DR-015]]).
- **In the browser:** two scripts written for this block, one for the small graph and one for the full graph. Every other part of the pages is built HTML.

## Quality / Performance

Every term and reference can be reached without JavaScript ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]). The graphs move only within the limits of [[FR-052-explore-the-glossary-as-a-graph|FR-052]].

## Open issues

The export file does not exist yet ([[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh|ISS-043]]).
