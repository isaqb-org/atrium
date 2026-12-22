---
id: DR-008
type: decision-record
title: Keep addresses in English in every language
status: draft
created: 2026-12-22
updated: 2026-12-22
sources: []
related: ["[[ISS-016-are-the-addresses-of-translated-pages-in-english-or-translat]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-22
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[GOAL-005-multilingual-platform]]", "[[GOAL-008-low-cost-of-ownership]]"]
amends: []
superseded-by: []
---

# Keep addresses in English in every language

> follows [[MADR]]

## Context and Problem Statement

Every language has its own address prefix ([[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]]). Is the rest of an address English in every language, or translated? Today's German site translates it in part (`/de/ueber-uns/`).

## Decision Drivers

- Adding a language is translation work only ([[GOAL-005-multilingual-platform|GOAL-005]]).
- Low maintenance counts more than an easy migration ([[GOAL-008-low-cost-of-ownership|GOAL-008]]).
- Existing addresses must keep working, so every changed address needs a redirect.

## Considered Options

1. English in every language: `/en/about/`, `/de/about/`
2. Translated per page: `/en/about/`, `/de/ueber-uns/`

## Decision Outcome

Chosen option: **1, English in every language**, because the file name is then the address and also links the language versions of a page. Nobody has to choose or maintain an address per language.

### Consequences

- Good: a new language or a later translation never changes an address.
- Bad: 173 of the 350 German addresses in today's sitemaps match no English path and need permanent redirects (301).
- Bad: visitors in other languages see English words in the address.

## More Information

- Settles [[ISS-016-are-the-addresses-of-translated-pages-in-english-or-translat|ISS-016]].
- The redirects: [[FR-031-keep-today-s-page-addresses-urls-working|FR-031]], collected in [atrium#16](https://github.com/isaqb-org/atrium/issues/16).
