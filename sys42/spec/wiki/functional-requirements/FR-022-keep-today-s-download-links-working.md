---
id: FR-022
type: functional-requirement
title: Keep today's download links working
status: draft
created: 2026-12-16
updated: 2027-01-02
sources: ["[[SRC-031-curriculum-downloads]]", "[[SRC-074-curriculum-downloads-from-public-isaqb-org-only]]", "[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[DT-008-foundation-level]]", "[[DT-032-module-page]]", "[[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement]]", "[[EIF-001-public-isaqb-org]]", "[[FR-021-offer-a-downloads-page-for-documents]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]", "[[STK-002-trainer]]", "[[STK-001-training-provider]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[ISS-055-which-old-documents-come-over-to-the-new-site]]"]
tags: [functional-requirement, downloads]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Must
lane: platform
order: 6
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Keep today's download links working

## Story

As a [[STK-002-trainer|trainer]] with links to isaqb.org documents in my material I want **every old download link to still deliver its document**, so that **my material does not break with the relaunch**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** a document of the former isaqb.org **then** atrium or [[EIF-001-public-isaqb-org|public.isaqb.org]] holds it. An exception is very rare and has a sound reason, and the list of old addresses names it with that reason ([[ISS-055-which-old-documents-come-over-to-the-new-site|ISS-055]]).
- **Given** the address of a curriculum PDF on today's isaqb.org **when** a visitor opens it **then** it redirects permanently (301) to the matching file on [[EIF-001-public-isaqb-org|public.isaqb.org]].
- **Given** the address of another document on today's isaqb.org **when** a visitor opens it **then** it redirects permanently to that document's file, on atrium or on public.isaqb.org.
- **Given** the address of a curriculum PDF that has no matching file on public.isaqb.org, for example in one language **when** a visitor opens it **then** it redirects permanently to the page about that curriculum: the [[DT-008-foundation-level|Foundation Level]] page or the [[DT-032-module-page|module page]]. That page leads to the published languages ([[SRC-074-curriculum-downloads-from-public-isaqb-org-only#Decisions in the opening round|SRC-074]]).
- **Given** the address of any other file that no longer exists **when** a visitor opens it **then** it redirects permanently to the [[FR-021-offer-a-downloads-page-for-documents|downloads page]].
- **Given** an old document that the new site does not hold **then** the list of old addresses without a matching page names it ([[FR-031-keep-today-s-page-addresses-urls-working|FR-031]], [[SRC-077-decisions-of-the-product-owner-on-2027-01-02|SRC-077]]).

These redirects are the part of the relaunch's redirects that covers files; pages are covered by [[FR-031-keep-today-s-page-addresses-urls-working|FR-031]]. They are configured on iSAQB's web server ([[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner|CON-004]]).

On 2027-01-02 the new site held 21 of the 210 old documents. For 14 it was not certain, and 175 were not on the site.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
