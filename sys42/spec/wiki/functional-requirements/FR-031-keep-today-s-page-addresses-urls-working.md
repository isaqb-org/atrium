---
id: FR-031
type: functional-requirement
title: Keep today's page addresses (URLs) working
status: draft
created: 2026-12-22
updated: 2027-01-02
sources: ["[[SRC-024-atrium-s-front-door-is-www-isaqb-org]]", "[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[DR-008-keep-addresses-in-english-in-every-language]]", "[[FR-022-keep-today-s-download-links-working]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]", "[[DT-038-home-page]]", "[[FR-072-point-to-the-curricula-instead-of-recommending-books]]", "[[DT-039-site-repository]]"]
tags: [functional-requirement, redirects]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: platform
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Keep today's page addresses (URLs) working

## Story

As a **visitor** with an old link to isaqb.org I want **it to lead me to the matching page of the new site**, so that **bookmarks, search results and links on other websites still work after the relaunch**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the address of a page in the English or German sitemaps of today's isaqb.org **when** a visitor opens it **then** a single permanent redirect (301) leads to the matching new page.
- **Given** the address of a page that no longer exists **when** a visitor opens it **then** it redirects permanently to the closest matching page, not simply to the [[DT-038-home-page|home page]].
- **Given** the tag, category, location and similar archive pages **then** one rule per group sends all pages of that group to one target, for example all tag pages to the blog overview.
- **Given** an address that an existing redirect rule of today's isaqb.org covers **when** a visitor opens it **then** it leads straight to the new address, without a second redirect.
- **Given** the list of all these addresses **when** the automatic check runs before launch **then** every address leads to an existing page, and none ends in "page not found" (404).
- **Given** an old address without a matching page on the new site **then** one file in the [[DT-039-site-repository|site repository]] lists it, `docs/old-addresses-without-counterpart.md` ([[SRC-077-decisions-of-the-product-owner-on-2027-01-02|SRC-077]]).

The addresses change because every language gets a prefix ([[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]]) and addresses are English in every language ([[DR-008-keep-addresses-in-english-in-every-language|DR-008]]). iSAQB's web server answers with the redirects ([[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner|CON-004]]). Files are covered by [[FR-022-keep-today-s-download-links-working|FR-022]]. The table of old and new addresses: [atrium#16](https://github.com/isaqb-org/atrium/issues/16).

On 2027-01-02, 391 of the 808 old pages had a matching page. A rule written by hand led 26 to another page, and only a rule for a whole group of addresses answered the other 391.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
