---
id: ISS-046
type: issue
title: How does atrium check that a training date is accredited?
status: open
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-049-find-an-accredited-training]]", "[[SRC-053-check-training-dates-by-rules]]"]
related: ["[[FR-053-find-an-accredited-training]]", "[[FR-057-check-training-dates-by-rules]]", "[[FR-058-clear-up-dubious-training-dates]]", "[[DT-013-accreditation]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]", "[[STK-012-product-owner]]", "[[STK-016-training-dates-admin]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: null
---

# How does atrium check that a training date is accredited?

**What's unresolved.** Dates of providers without a valid [[DT-013-accreditation|accreditation]] must not appear in the [[DT-028-training-finder|training finder]] ([[FR-053-find-an-accredited-training|FR-053]]). Nothing checks this yet: rule R8 of [[FR-057-check-training-dates-by-rules|FR-057]] is open. Also open is when an accreditation ends.

**Affects.** [[FR-053-find-an-accredited-training|FR-053]], [[FR-057-check-training-dates-by-rules|FR-057]], [[FR-058-clear-up-dubious-training-dates|FR-058]]

**Context / evidence.** The LDAP directory holds the accreditations ([[CTX-001-atrium-context|CTX-001]]). Who enters a provider's accredited trainings is a question of its own ([[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]]).

**Options.**
1. atrium refuses a date whose training is not accredited for the provider. The finder stays clean, but wrong or missing accreditation data blocks correct dates.
2. atrium warns, and the [[STK-016-training-dates-admin|training dates admin]] clears it up. Nothing is blocked, but a date without accreditation can be public for a while.

**Resolution.** —
