---
id: EIF-001
type: external-interface
title: public.isaqb.org
status: draft
created: 2026-12-16
updated: 2026-12-16
sources: ["[[SRC-031-curriculum-downloads]]"]
related: ["[[DT-042-curriculum-repository]]", "[[DT-012-curriculum]]", "[[DT-035-curriculum-page]]", "[[FR-009-offer-a-page-per-curriculum-version]]", "[[FR-021-offer-a-downloads-page-for-documents]]", "[[FR-022-keep-today-s-download-links-working]]"]
tags: [external-interface]
partner: "iSAQB's curriculum publishing: the curriculum repositories on GitHub and the site public.isaqb.org generated from them"
tier: supply
short-title: "public.isaqb.org"
flows:
  - { data: "Curriculum versions, release dates, languages and file links", direction: inbound, format: "Releases of the curriculum repositories on GitHub", trigger: "Every atrium build", label: "versions" }
---

# public.isaqb.org

**Purpose.** The central download site for iSAQB's [[DT-012-curriculum|curricula]], outside [[DT-027-atrium|atrium]]. It is generated automatically from the [[DT-042-curriculum-repository|curriculum repositories]] on GitHub. Besides the curricula it holds the Foundation Level exam rules, the mock exams, the Expert Level exam regulations and the iSAQB glossary. Every file has its home here, and atrium links to it without holding a copy ([[SRC-031-curriculum-downloads#Decisions in the opening round|SRC-031]]).

**Flows.** On every build, atrium reads the versions, release dates, languages and file links of each curriculum from the curriculum repositories. Its [[DT-035-curriculum-page|curriculum pages]] then link to the files on public.isaqb.org ([[FR-009-offer-a-page-per-curriculum-version|FR-009]]). How atrium reads them is an architecture decision.

**Belongs to.** No context page yet.

> [!note] Open points
> None.
