---
id: EIF-009
type: external-interface
title: Curriculum repositories
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-035-context-systems]]"]
related: ["[[CTX-001-atrium-context]]", "[[DT-042-curriculum-repository]]", "[[EIF-001-public-isaqb-org]]", "[[FR-009-offer-a-page-per-curriculum-version]]", "[[DT-012-curriculum]]"]
tags: [external-interface]
partner: "The curriculum repositories on GitHub, from which iSAQB's curricula are published"
tier: supply
short-title: "Curriculum repositories"
flows: 
  - { data: "Curriculum versions, release dates, languages and file links", direction: inbound, format: "Releases of the curriculum repositories on GitHub", trigger: "Every atrium build", label: "versions" }
---

# Curriculum repositories

**Purpose.** The [[DT-042-curriculum-repository|curriculum repositories]] hold iSAQB's [[DT-012-curriculum|curricula]]. Their releases tell atrium which versions exist ([[FR-009-offer-a-page-per-curriculum-version|FR-009]]).

**Flows.** On every build, atrium reads the versions, release dates, languages and file links of each curriculum. The files themselves are published on [[EIF-001-public-isaqb-org|public.isaqb.org]].

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> None.
