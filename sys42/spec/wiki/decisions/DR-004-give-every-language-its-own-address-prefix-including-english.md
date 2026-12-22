---
id: DR-004
type: decision-record
title: Give every language its own address prefix, including English
status: draft
created: 2026-12-16
updated: 2026-12-22
sources: []
related: ["[[ISS-015-does-english-get-the-address-prefix-en]]", "[[DT-038-home-page]]", "[[CON-001-atrium-lives-under-the-isaqb-org-domain]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[STK-009-is-wg]]", "[[STK-012-product-owner]]", "[[DR-008-keep-addresses-in-english-in-every-language]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-16
decision-makers: ["product owner", "Infrastructure Working Group"]
consulted: []
informed: []
drivers: ["[[GOAL-005-multilingual-platform]]"]
amends: []
superseded-by: []
---

# Give every language its own address prefix, including English

> follows [[MADR]]

## Context and Problem Statement

Today English pages of www.isaqb.org have addresses without a language prefix (`/about/`), German pages sit under `/de/`. atrium adds more languages ([[GOAL-005-multilingual-platform|GOAL-005]]). Does English get a prefix too?

## Decision Drivers

- At least one stakeholder expects regional variants, such as US and British English.
- All languages should follow one address pattern.
- Existing addresses must keep working, so every changed address needs a redirect.

## Considered Options

1. No prefix for English: `/about/`, `/de/about/`
2. A prefix for every language: `/en/about/`, `/de/about/`

## Decision Outcome

Chosen option: **2, a prefix for every language**, because all languages then follow one pattern, and `/en/` is the generic English version next to possible regional ones. The redirects it needs are accepted.

- https://www.isaqb.org/ redirects to `/en/`.
- **Regional variants are optional.** A language has one version without a region (`/en/`). A variant such as `/en-us/` or `/en-gb/` can be added where its content differs. Text missing in a variant comes from its language, then from English.
- Regional variants use official country codes: British English is `en-GB`, not `en-UK`.

### Consequences

- Good: no language is a special case in addresses, host rules or statistics.
- Good: regional variants can follow later without changing existing addresses.
- Bad: all 425 English addresses in today's sitemaps change and need permanent redirects (301), which the host must provide.
- Bad: each regional variant adds a full set of pages, mostly copies of its language's pages.

## More Information

- Settles [[ISS-015-does-english-get-the-address-prefix-en|ISS-015]].
- The rest of an address is English in every language (`/de/about/`): [[DR-008-keep-addresses-in-english-in-every-language|DR-008]].
- The redirects: [[FR-031-keep-today-s-page-addresses-urls-working|FR-031]], collected in [atrium#16](https://github.com/isaqb-org/atrium/issues/16).
