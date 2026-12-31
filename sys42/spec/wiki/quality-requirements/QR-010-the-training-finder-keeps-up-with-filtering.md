---
id: QR-010
type: quality-requirement
title: The training finder keeps up with filtering
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-049-find-an-accredited-training]]"]
related: ["[[FR-053-find-an-accredited-training]]", "[[DT-028-training-finder]]"]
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
- **Environment.** Normal operation, 1,000 upcoming [[DT-020-training-date|training dates]] already loaded.
- **Response.** atrium updates the list and the hit count.
- **Measure.** At most 300 ms from the change to the updated list and hit count.

**Applies to.** [[FR-053-find-an-accredited-training|FR-053]]
**Tensions.** none known.

> [!note] Notes
> On which device this is measured is not set.
