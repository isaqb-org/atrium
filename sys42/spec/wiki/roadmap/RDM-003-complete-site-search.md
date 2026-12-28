---
id: RDM-003
type: roadmap-entry
title: Complete site search
status: draft
created: 2026-12-22
updated: 2026-12-28
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]"]
related: ["[[FR-001-site-search]]", "[[FR-005-tolerate-typos-and-spellings]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[DT-031-isaqb-terminology]]"]
tags: [roadmap-entry]
kind: deliverable
release-key:
target-date:
responsible:
targets:
  - { to: "[[FR-004-rank-and-group-results]]" }
  - { to: "[[FR-006-find-a-term-by-synonym]]" }
uses: []
---

# Complete site search

**Deliverable.** The [[FR-001-site-search|site search]] beyond [[RDM-001-first-production-release-of-isaqb-org|the first production release]]:

- fine-tuned weights for the order of the results ([[FR-004-rank-and-group-results|FR-004]])
- hits inside German compounds, such as "architektur" in "Softwarearchitektur"
- synonyms ([[FR-006-find-a-term-by-synonym|FR-006]]), which need the [[DT-031-isaqb-terminology|iSAQB terminology]] first

The requirements for weights and compounds are collected in [atrium#51](https://github.com/isaqb-org/atrium/issues/51).
