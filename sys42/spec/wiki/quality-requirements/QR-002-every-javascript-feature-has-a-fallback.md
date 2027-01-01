---
id: QR-002
type: quality-requirement
title: "Every JavaScript feature has a fallback"
status: draft
created: 2026-11-26
updated: 2026-12-31
sources: ["[[SRC-021-partner-logo-marquee]]", "[[SRC-030-list-of-certification-bodies]]", "[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]", "[[SRC-067-how-filtering-in-the-training-finder-stays-fast]]"]
related: ["[[FR-010-show-the-partner-logo-marquee]]", "[[FR-001-site-search]]", "[[FR-002-show-results-while-typing]]", "[[DT-028-training-finder]]", "[[GOAL-002-excellent-usability]]", "[[QR-003-every-core-task-by-keyboard-alone]]", "[[FR-020-show-the-list-of-certification-bodies]]", "[[FR-050-look-up-a-glossary-term-on-a-page-of-its-own]]", "[[FR-051-browse-the-glossary-from-a-to-z-and-by-topic]]", "[[FR-052-explore-the-glossary-as-a-graph]]", "[[BB-002-training-finder]]"]
tags: [quality-requirement]
dimensions: [usable]
priority: must
testable: true
---

# Every JavaScript feature has a fallback

**Q42 dimensions.** Usable (accessibility, robustness of use).

**Scenario (Q42 quality scenario).**
- **Source.** A visitor.
- **Stimulus.** Opens any atrium page with JavaScript switched off or failing to load.
- **Environment.** Normal operation.
- **Response.** atrium shows the page's content. Features that need JavaScript fall back to a simpler form, for example a static logo order, a search form that opens the results page, or the full list of training dates by month, with the finder filters hidden ([[SRC-067-how-filtering-in-the-training-finder-stays-fast#Closing round|SRC-067, Q1]]).
- **Measure.** Every core task of [[GOAL-002-excellent-usability|GOAL-002]] can be completed with JavaScript off.

**Applies to.** [[FR-010-show-the-partner-logo-marquee|FR-010]], [[FR-001-site-search|FR-001]], [[FR-002-show-results-while-typing|FR-002]], [[DT-028-training-finder|training finder]], [[FR-020-show-the-list-of-certification-bodies|FR-020]], [[FR-050-look-up-a-glossary-term-on-a-page-of-its-own|FR-050]], [[FR-051-browse-the-glossary-from-a-to-z-and-by-topic|FR-051]], [[FR-052-explore-the-glossary-as-a-graph|FR-052]]
**Tensions.** —

> [!note] Notes
> Some atrium features may need JavaScript; this requirement asks for a fallback, not for working without it. Set by the human, 2026-11-26.
