---
id: EIF-010
type: external-interface
title: Glossary repository
status: draft
created: 2026-12-28
updated: 2027-01-02
sources: ["[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[DT-048-glossary]]", "[[EIF-001-public-isaqb-org]]", "[[FR-049-glossary-of-software-architecture-terms-on-the-site]]", "[[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo]]", "[[BB-001-glossary]]", "[[CTX-001-atrium-context]]", "[[EIF-009-curriculum-repositories]]", "[[STK-015-glossary-working-group]]", "[[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh]]", "[[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its]]", "[[CON-005-the-public-site-needs-no-consent-banner]]"]
tags: [external-interface]
partner: "The glossary repository on GitHub, in which iSAQB's glossary working group writes the glossary"
tier: supply
short-title: "Glossary repository"
flows: 
  - { data: "Terms, references, the links between them and the pictures of the definitions, in English and German", direction: inbound, format: "Export file of the latest glossary release", trigger: "Every atrium build", label: "glossary" }
---

# Glossary repository

**Purpose.** The [[STK-015-glossary-working-group|glossary working group]] writes the [[DT-048-glossary|glossary]] in the public repository [isaqb-org/glossary](https://github.com/isaqb-org/glossary). Its releases give atrium the content of the glossary's pages ([[FR-049-glossary-of-software-architecture-terms-on-the-site|FR-049]]).

**Flows.** On every build, atrium reads the export file `glossary.json` of the latest release ([[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo|DR-010]]). The file holds every term with its names and definitions per language and its glossary topic, every reference, and the links between them. It also holds the pictures that the definitions show, and atrium serves them itself ([[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its|DR-015]]). The HTML file and the PDF of the same release are published on [[EIF-001-public-isaqb-org|public.isaqb.org]].

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> - The glossary working group has not yet agreed to build the export file, and the place where a release publishes it is open ([[ISS-043-does-the-glossary-working-group-build-the-export-file-and-wh|ISS-043]]).
