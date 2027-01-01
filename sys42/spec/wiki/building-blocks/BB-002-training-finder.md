---
id: BB-002
type: building-block
title: Training finder
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-067-how-filtering-in-the-training-finder-stays-fast]]"]
related: ["[[DT-028-training-finder]]", "[[DT-020-training-date]]", "[[DT-039-site-repository]]"]
tags: [building-block, training-finder]
parent:
drivers: ["[[FR-053-find-an-accredited-training]]", "[[QR-010-the-training-finder-keeps-up-with-filtering]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[QR-003-every-core-task-by-keyboard-alone]]"]
decisions: ["[[DR-002-build-the-isaqb-org-site-with-astro]]"]
uses: []
location: "src/layouts/Finder.astro, src/lib/finder-client.ts, src/lib/finder-filter.mjs"
state: current
superseded-by:
---

# Training finder

> follows [[arc42]] (section 5, black box)

## Purpose / Responsibility

Shows all upcoming [[DT-020-training-date|training dates]] on one page and filters them in the browser ([[DT-028-training-finder|training finder]], [[FR-053-find-an-accredited-training|FR-053]]).

## Interfaces

- **Page:** built HTML with one row per training date. Without JavaScript it shows the full list by month ([[QR-002-every-javascript-feature-has-a-fallback|QR-002]]).
- **In the browser:** a script hides the rows that do not match the filters. No server takes part, because the site is static.

## Quality / Performance

**Filtering stays fast** ([[QR-010-the-training-finder-keeps-up-with-filtering|QR-010]]). When many rows appear again, laying out and drawing all of them takes the most time. The browser therefore skips rows outside the screen until someone scrolls to them. This is plain CSS in `src/styles/isaqb27.css` of the [[DT-039-site-repository|site repository]]:

- `content-visibility: auto` skips a row while it is off screen.
- `contain-intrinsic-size` gives the assumed height of a skipped row: 113 px, on phones 236 px. If the design of a row changes, both values need adapting. Wrong values only make the scroll bar jump a little.
- `overflow-clip-margin: 8px` keeps the focus ring of a link visible, which would otherwise be cut off at the edge of the row ([[QR-003-every-core-task-by-keyboard-alone|QR-003]]). A browser that does not know this property shows all rows the usual way, only slower.

All rows stay in the page, so links, keyboard use and the browser's own search still reach every date.

Time from the filter change to the updated page, in Chrome with 1,096 dates, six changes:

| Processor | Without skipping | With skipping, slowest change |
|---|---|---|
| normal | 81 to 120 ms | 22 ms |
| slowed down four times | 325 to 434 ms | 40 ms |

Not chosen:

- Pages, or loading more rows while scrolling: more code, and the browser's own search no longer finds every date.
- Filtering on a server: the static site has none.

## Open issues

- Without JavaScript the filters do nothing but are still visible. They have to be hidden ([[SRC-067-how-filtering-in-the-training-finder-stays-fast#Closing round|SRC-067, Q1]]).
- The measuring script is not in the site repository yet.
- Safari and Firefox are not measured. Each is measured once by hand before the first release, and the results are added here. The limit of QR-010 applies to Chrome only ([[SRC-067-how-filtering-in-the-training-finder-stays-fast#Closing round|SRC-067, Q3]]).
