---
id: ISS-032
type: issue
title: How does the search handle incomplete input and weigh results?
status: resolved
created: 2026-12-23
updated: 2026-12-31
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-064-information-architecture-of-isaqb-org]]"]
related: ["[[RDM-001-first-production-release-of-isaqb-org]]", "[[RDM-003-complete-site-search]]", "[[FR-001-site-search]]", "[[FR-002-show-results-while-typing]]", "[[FR-004-rank-and-group-results]]", "[[FR-005-tolerate-typos-and-spellings]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: 2026-12-31
---

# How does the search handle incomplete input and weigh results?

**What's unresolved.** [[FR-005-tolerate-typos-and-spellings|FR-005]] covers typos and [[FR-004-rank-and-group-results|FR-004]] a basic order. How many characters of a word's beginning are enough, whether typos and incomplete words combine, and how much each field and content tag counts is not defined.

**Affects.** [[FR-001-site-search|FR-001]], [[FR-002-show-results-while-typing|FR-002]], [[FR-004-rank-and-group-results|FR-004]], [[FR-005-tolerate-typos-and-spellings|FR-005]], [[RDM-001-first-production-release-of-isaqb-org|RDM-001]], [[RDM-003-complete-site-search|RDM-003]]

**Context / evidence.** The first release finds words by their beginning. The search takes the word being typed as a beginning ([[FR-002-show-results-while-typing|FR-002]]), and titles count more than headings, headings more than body text ([[FR-004-rank-and-group-results|FR-004]]). Fine-tuned weights and hits inside German compounds follow later. GitHub: [isaqb-org/atrium issue 51](https://github.com/isaqb-org/atrium/issues/51).

**Options.**
1. Capture matching on the beginning of a word now, and the weights after the launch, when real queries exist (recommended by the agent).
2. Capture both together. One step fewer, but the weights rest on guesses.

**Resolution.** Option 1. Words are found by their beginning ([[FR-002-show-results-while-typing|FR-002]]), and typos and incomplete words combine ([[FR-005-tolerate-typos-and-spellings|FR-005]]). The weights are tuned after the launch ([[RDM-003-complete-site-search|RDM-003]]), with the fixed list of typical queries, because search queries are never recorded ([[SRC-064-information-architecture-of-isaqb-org#Closing round|SRC-064, Q4 and Q5]]).
