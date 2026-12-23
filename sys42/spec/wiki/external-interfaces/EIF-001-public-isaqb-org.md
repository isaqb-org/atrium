---
id: EIF-001
type: external-interface
title: public.isaqb.org
status: draft
created: 2026-12-16
updated: 2026-12-23
sources: ["[[SRC-031-curriculum-downloads]]", "[[SRC-035-context-systems]]", "[[SRC-042-re-organize-curricula-downloads]]"]
related: ["[[DT-042-curriculum-repository]]", "[[DT-012-curriculum]]", "[[DT-035-curriculum-page]]", "[[FR-009-offer-a-page-per-curriculum-version]]", "[[FR-021-offer-a-downloads-page-for-documents]]", "[[FR-022-keep-today-s-download-links-working]]", "[[CTX-001-atrium-context]]", "[[FR-038-reach-every-curriculum-from-the-module-table]]"]
tags: [external-interface]
partner: "iSAQB's curriculum publishing: the curriculum repositories on GitHub and the site public.isaqb.org generated from them"
tier: supply
short-title: "public.isaqb.org"
flows:
  - { data: "Curriculum files and documents", direction: inbound, format: "HTTPS download links", trigger: "A visitor follows a link on atrium", label: "downloads" }
---

# public.isaqb.org

**Purpose.** The central download site for iSAQB's [[DT-012-curriculum|curricula]], outside [[DT-027-atrium|atrium]]. It is generated automatically from the [[DT-042-curriculum-repository|curriculum repositories]] on GitHub. Besides the curricula it holds the Foundation Level exam rules, the mock exams, the Expert Level exam regulations and the iSAQB glossary. Every file has its home here, and atrium links to it without holding a copy ([[SRC-031-curriculum-downloads#Decisions in the opening round|SRC-031]]).

**Flows.** On every build, atrium reads the versions, release dates, languages and file links of each curriculum from the [[EIF-009-curriculum-repositories|curriculum repositories]]. Its [[DT-035-curriculum-page|curriculum pages]] then link to the files on public.isaqb.org ([[FR-009-offer-a-page-per-curriculum-version|FR-009]]). How atrium reads them is an architecture decision.

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> - The Chinese Foundation Level curriculum is not published here yet. The Foundation Level working group publishes it before the relaunch ([[SRC-042-re-organize-curricula-downloads#Closing round|SRC-042, Q3]]).
> - The Italian, Spanish and Portuguese Foundation Level curricula here are version 2021.1, the English and German ones 2025.1-rev2 ([[SRC-042-re-organize-curricula-downloads#Closing round|SRC-042, Q4]]). Who updates them, and by when, is open.
