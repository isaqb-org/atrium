---
id: QR-010
type: quality-requirement
title: The training finder keeps up with filtering
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-049-find-an-accredited-training]]", "[[SRC-067-how-filtering-in-the-training-finder-stays-fast]]"]
related: ["[[FR-053-find-an-accredited-training]]", "[[DT-028-training-finder]]", "[[BB-002-training-finder]]"]
tags: [quality-requirement, training-finder]
dimensions: [usable, efficient]
priority: must
testable: true
---

# The training finder keeps up with filtering

**Q42 dimensions.** Usable, efficient (time behaviour).

**Scenario (Q42 quality scenario).** > follows [[Q42]]

- **Source.** A [[STK-004-certification-prospect|certification prospect]].
- **Stimulus.** Changes a filter in the [[DT-028-training-finder|training finder]].
- **Environment.** Normal operation, 1,000 upcoming [[DT-020-training-date|training dates]] already loaded. Chrome, with the processor slowed down four times in its developer tools ([[SRC-067-how-filtering-in-the-training-finder-stays-fast#Decisions in the opening round|SRC-067]]).
- **Response.** atrium updates the list and the hit count.
- **Measure.** At most 300 ms from the change to the updated list and hit count, for the slowest of six filter changes. Measured by hand with a script in the [[DT-039-site-repository|site repository]] whenever the rows or filters of the finder change ([[SRC-067-how-filtering-in-the-training-finder-stays-fast#Closing round|SRC-067, Q2]]).

**Applies to.** [[FR-053-find-an-accredited-training|FR-053]]
**Tensions.** none known.
