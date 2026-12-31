---
id: SRC-067
type: source
title: How filtering in the training finder stays fast
status: captured
created: 2026-12-31
updated: 2026-12-31
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/architecture/training-finder-speedup-concept.md"
captured: 2026-12-31
sha256: 8c5e81cccb06abc1d50aabf15509332d9a8fa7cc3cfdf9596b048828ee71a53a
captured-pages: ["[[BB-002-training-finder]]", "[[QR-010-the-training-finder-keeps-up-with-filtering]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[FR-053-find-an-accredited-training]]", "[[DT-028-training-finder]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
---

# How filtering in the training finder stays fast

Concept of 2026-12-31: the browser skips rows outside the screen, so that filtering 1,000 training dates stays within 300 ms. Built and merged with [pull request 69](https://forgejo.isaqb.org/atrium/isaqb.org-site/pulls/69) of the site repository.

## Closing round
1. What happens to the finder's filters without JavaScript? → The full list by month is enough as the fallback. The filters are hidden.
2. How is the 300 ms limit checked from now on? → With a script kept in the site repository, run by hand whenever the rows or filters of the finder change. No check in the build.
3. Are Safari and Firefox measured? → Yes, once each by hand before the first release. The limit applies to Chrome only.

## Decisions in the opening round
- The technique is described in a building block of its own, "Training finder", not in a crosscutting concept or a decision record.
- The 300 ms of QR-010 are measured in Chrome with the processor slowed down four times. The slowest of six filter changes counts.
