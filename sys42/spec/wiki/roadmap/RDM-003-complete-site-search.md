---
id: RDM-003
type: roadmap-entry
title: Complete site search
status: draft
created: 2026-12-22
updated: 2026-12-31
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-064-information-architecture-of-isaqb-org]]"]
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

- fine-tuned weights for the order of the results ([[FR-004-rank-and-group-results|FR-004]]), tuned with the fixed list of typical queries of [[FR-001-site-search|FR-001]] ([[SRC-064-information-architecture-of-isaqb-org#Closing round|SRC-064, Q5]]). Site work: [isaqb.org-site#89](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/89)
- hits inside German compounds, such as "architektur" in "Softwarearchitektur"
- synonyms ([[FR-006-find-a-term-by-synonym|FR-006]]), which need the [[DT-031-isaqb-terminology|iSAQB terminology]] first

The requirements for weights and compounds are collected in [atrium#51](https://github.com/isaqb-org/atrium/issues/51).
