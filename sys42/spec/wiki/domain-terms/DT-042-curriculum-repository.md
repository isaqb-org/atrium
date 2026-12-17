---
id: DT-042
type: domain-term
title: curriculum repository
status: draft
created: 2026-12-16
updated: 2026-12-17
sources: ["[[SRC-031-curriculum-downloads]]", "[[SRC-035-context-systems]]"]
related: ["[[DT-012-curriculum]]", "[[DT-039-site-repository]]", "[[DT-035-curriculum-page]]", "[[EIF-001-public-isaqb-org]]", "[[FR-009-offer-a-page-per-curriculum-version]]", "[[EIF-009-curriculum-repositories]]"]
tags: ["domain-term", "certification"]
aliases: []
translations: {}
bounded-context: iSAQB
agreed: false
stereotype:
---

# curriculum repository

**Definition.** The public GitHub repository of one [[DT-012-curriculum|curriculum]], in the iSAQB organisation, such as `curriculum-foundation` or `curriculum-adoc`. Its releases are the curriculum's versions. Every curriculum has one ([[SRC-031-curriculum-downloads#Closing round|SRC-031, Q1]]).

**In context.** [[EIF-001-public-isaqb-org|public.isaqb.org]] is generated from the curriculum repositories, and atrium reads versions, release dates, languages and file links from them ([[FR-009-offer-a-page-per-curriculum-version|FR-009]]).

**Distinguish from.** [[DT-039-site-repository|Site repository]]: holds atrium's own site, on iSAQB's Forgejo, not on GitHub.
