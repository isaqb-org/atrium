---
id: SRC-060
type: source
title: No training prices, no availability
status: captured
created: 2026-12-31
updated: 2026-12-31
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/constraints/no-prices-no-availability.md"
captured: 2026-12-31
sha256: 872f07d79c193942eb3deecfa07061e19ae8ad3641c086c934c8c71195fd950f
captured-pages: ["[[CON-006-atrium-shows-no-training-prices-and-no-availability]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-061-maintain-every-organisation-s-profile]]", "[[FR-057-check-training-dates-by-rules]]", "[[FR-053-find-an-accredited-training]]", "[[FR-017-certification-body-profiles]]"]
---

# No training prices, no availability

atrium shows no training prices and no availability, with the exam fees as the only exception.

## Closing round
1. Where do amounts block, and where do they only warn? → In a profile the app refuses to publish. For training dates the rule warns.
2. Can the editorial team publish a profile despite an amount? → Yes.
3. Are the exam fees the same everywhere? → No. The Advanced Level has one fee, set by iSAQB. For the Foundation Level the fee varies by country, and atrium refers to the certification bodies.

## Decisions in the opening round
- There is no review that finds prices in texts ([[DR-006-publish-profile-changes-without-review|DR-006]]). Instead, the app checks texts for amounts of money automatically, and the check becomes a rule for training dates too ([[FR-057-check-training-dates-by-rules|FR-057]], R10).
