---
id: DR-010
type: decision-record
title: Build the glossary pages from an export of the glossary repository
status: draft
created: 2026-12-28
updated: 2027-01-02
sources: ["[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[DT-048-glossary]]", "[[EIF-010-glossary-repository]]", "[[EIF-001-public-isaqb-org]]", "[[EIF-009-curriculum-repositories]]", "[[CTX-001-atrium-context]]", "[[BB-001-glossary]]", "[[DT-039-site-repository]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[DR-009-keep-the-brand-guide-s-master-in-the-site-repository]]", "[[STK-015-glossary-working-group]]", "[[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh]]", "[[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-28
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[FR-049-glossary-of-software-architecture-terms-on-the-site]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[GOAL-008-low-cost-of-ownership]]"]
amends: []
superseded-by: []
---

# Build the glossary pages from an export of the glossary repository

> follows [[MADR]]

## Context and Problem Statement

The [[DT-048-glossary|glossary]] defines about 280 terms and lists about 40 references, in English and German. The [[STK-015-glossary-working-group|glossary working group]] writes it as AsciiDoc in the [[EIF-010-glossary-repository|glossary repository]]. The glossary is to appear on the site as pages in its layout, with a page for every term ([[FR-049-glossary-of-software-architecture-terms-on-the-site|FR-049]]). How does its content get from the glossary repository into the site?

## Decision Drivers

- The working group keeps writing in its repository. Nobody edits a definition in the [[DT-039-site-repository|site repository]].
- A glossary release reaches the site without anyone copying or merging it ([[GOAL-008-low-cost-of-ownership|GOAL-008]]).
- atrium reads what it does not own at build time ([[CTX-001-atrium-context|atrium context]]), as it does for the curricula ([[EIF-009-curriculum-repositories|EIF-009]]).
- Every term can be reached without JavaScript ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).

## Considered Options

1. Keep linking to public.isaqb.org, with no glossary content on the site
2. An export file per glossary release, read at every site build
3. The same export file, with a copy in the site repository that a scheduled job renews with a pull request
4. The glossary repository as a Git submodule of the site repository, read as AsciiDoc by the site build
5. A site of its own at glossary.isaqb.org, built in the glossary repository in the site's layout

## Decision Outcome

Chosen option: **2, an export file read at every site build**, because it gives every term a page on the site, keeps the working group's repository the one place where definitions are written, and needs no job and no merge on the site's side.

The glossary repository builds `glossary.json` with every release, next to the HTML file and the PDF. The file holds every term with its names and definitions per language, every reference, and the links between them. The [[BB-001-glossary|Glossary]] building block reads the file of the latest release at every build and builds the pages from it.

### Consequences

- Good: a glossary release is public with the next site build.
- Good: the glossary follows the same pattern as the curricula.
- Good: the site build needs no AsciiDoc.
- Bad: nobody on the site's side sees a release before it is public. The working group's review and release are the only check.
- Bad: the format of the export file binds two repositories. A change to it needs a change in both.
- Bad: two builds of the same commit of the site repository can differ, when a glossary release lies between them.

### Confirmation

The site build stops when it cannot fetch or read the export file, when a link between two terms has no target, or when a term would get the address of the graph or of the references. The live site then stays as it is.

## Pros and Cons of the Options

- Option 1 costs nothing, but leaves the terms without addresses, outside the search and in another layout.
- Option 3 lets someone read a release before it is public, and the build needs no network for the glossary. But the site shows the former release until someone merges, and the job needs upkeep. [[DR-009-keep-the-brand-guide-s-master-in-the-site-repository|DR-009]] rejected such a job for the brand guide for these reasons.
- Option 4 needs no export format, but the site build would have to understand AsciiDoc and the glossary's conventions for anchors and languages. A submodule also pins a commit that someone has to move.
- Option 5 leaves everything with the working group, but header, footer and layout would have to be kept in step in a second place, and the site search would not cover the terms.

## More Information

- The working group has not yet agreed to build the export file, and the place where a release publishes it is open ([[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh|ISS-043]]).
- The HTML file and the PDF stay on [[EIF-001-public-isaqb-org|public.isaqb.org]]. atrium links to them and holds no copy.

### Amendment (2027-01-02)

The export file also holds the pictures that the definitions show. The site serves them itself, so atrium holds a copy of these pictures ([[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its|DR-015]]).
