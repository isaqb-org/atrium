---
id: DR-015
type: decision-record
title: Serve the pictures of glossary definitions from the site itself
status: draft
created: 2027-01-02
updated: 2027-01-02
sources: ["[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[DT-048-glossary]]", "[[EIF-010-glossary-repository]]", "[[EIF-001-public-isaqb-org]]", "[[BB-001-glossary]]", "[[DT-039-site-repository]]", "[[STK-015-glossary-working-group]]", "[[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo]]", "[[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2027-01-02
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[CON-005-the-public-site-needs-no-consent-banner]]", "[[FR-050-look-up-a-glossary-term-on-a-page-of-its-own]]"]
amends: ["[[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo]]"]
superseded-by: []
---

# Serve the pictures of glossary definitions from the site itself

> follows [[MADR]]

## Context and Problem Statement

Six terms of the [[DT-048-glossary|glossary]] show a picture in their definition, on their English and German pages. The export file of the glossary ([[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo|DR-010]]) named each picture by its address on [[EIF-001-public-isaqb-org|public.isaqb.org]], so the page of such a term loaded its picture from there. GitHub Pages serves public.isaqb.org: the browser of each visitor connected to GitHub without a click. [[CON-005-the-public-site-needs-no-consent-banner|CON-005]] rules that out. How does a definition show its picture?

## Decision Drivers

- Opening a page loads nothing from other domains ([[CON-005-the-public-site-needs-no-consent-banner|CON-005]]).
- The privacy policy of isaqb.org says that the site uses no service provider outside the European Union. It stays as it is.
- The [[STK-015-glossary-working-group|glossary working group]] keeps its pictures in the [[EIF-010-glossary-repository|glossary repository]], next to the definitions.
- The text and the pictures of a glossary release fit together on the site.

## Considered Options

1. The export file carries the pictures, and the site serves them itself
2. The site build fetches each picture from public.isaqb.org and serves it itself
3. CON-005 gets an exception for public.isaqb.org, and the pictures load from there

## Decision Outcome

Chosen option: **1, the export file carries the pictures, and the site serves them itself**, because no visitor data reaches GitHub, the privacy policy needs no change, and one file brings the text and the pictures of a release to the site ([[SRC-077-decisions-of-the-product-owner-on-2027-01-02#Decisions in the opening round|SRC-077]]).

The export file lists each picture once, with its file name and its content. A definition names its picture by the file name and holds no address. The [[BB-001-glossary|Glossary]] building block publishes each picture at an address of the site, the same one in every language.

### Consequences

- Good: CON-005 holds without an exception for the glossary.
- Good: the site build needs no second fetch for the glossary.
- Bad: the export file grows. With the nine pictures of 2027-01-02 it grew from 0.56 MB to 1.06 MB.
- Bad: the rules for a picture stand in two repositories and have to stay the same.
- Bad: an SVG picture must be a plain drawing, because the site serves it as a document of its own that could run a script. An author whose drawing tool writes more saves the picture as plain SVG or as PNG.

### Confirmation

The build of the glossary stops for a picture from a web address, a missing picture, a picture of more than 1 MB, and an SVG file that is more than a plain drawing. The site build refuses an export file in which a picture of a definition has an address, and it checks each picture by the same rules. The test of [[CON-005-the-public-site-needs-no-consent-banner|CON-005]] opens the page of a term with a picture.

## Pros and Cons of the Options

- Option 2 keeps the export file small. But the site build fetches from a second place, and text and pictures can come from different releases when a release lies between the two fetches.
- Option 3 needs no change to the export file or the site. But every visit of such a page sends the visitor's IP address to GitHub, and the privacy policy would have to say so and lose its sentence about service providers outside the European Union.

## More Information

- The export with pictures: [pull request 285 of the glossary repository](https://github.com/isaqb-org/glossary/pull/285).
- The HTML file and the PDF of the glossary stay on public.isaqb.org, and atrium links to them ([[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo|DR-010]]).
