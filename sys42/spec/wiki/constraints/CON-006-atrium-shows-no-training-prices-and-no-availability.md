---
id: CON-006
type: constraint
title: atrium shows no training prices and no availability
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-060-no-training-prices-no-availability]]"]
related: ["[[DT-019-training]]", "[[DT-020-training-date]]", "[[DT-028-training-finder]]", "[[DT-030-provider-page]]", "[[DT-007-cpsa]]", "[[DT-014-certification-body]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-053-find-an-accredited-training]]", "[[FR-057-check-training-dates-by-rules]]", "[[FR-061-maintain-every-organisation-s-profile]]", "[[FR-017-certification-body-profiles]]", "[[STK-007-editorial-team]]", "[[GOAL-009-fairness-towards-providers-and-trainers]]"]
tags: [constraint]
category: organizational
---

# atrium shows no training prices and no availability

**Constraint.** atrium never shows the price of a [[DT-019-training|training]] or its availability: no booking status, no "seats left", "almost full", "fully booked" or "waiting list". This holds for the [[DT-028-training-finder|training finder]], [[DT-030-provider-page|provider pages]], exports and every other view. Only the fees for the [[DT-007-cpsa|CPSA]] exams may appear.

**Rationale / origin.** Prices and availability would make providers comparable and favour some of them, against iSAQB's neutrality. Exam fees do not touch the competition between providers.

**Impact.**
- A [[DT-020-training-date|training date]] has no field for price or booking status. Providers manage booking and seats in their own systems, and atrium only links there.
- Texts are checked for amounts of money: a currency sign such as € or $, or a word such as "EUR" or "Euro". In a profile the app refuses them ([[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-025-edit-the-own-academic-partner-profile|FR-025]]), for a training date it warns ([[FR-057-check-training-dates-by-rules|FR-057]]).
- Statements about seats are not checked automatically. The app states the rule at the text field, and the [[STK-007-editorial-team|editorial team]] corrects what it finds ([[FR-061-maintain-every-organisation-s-profile|FR-061]]).
- Exam fees: the Advanced Level has one fee. For the Foundation Level it varies by country, and atrium refers to the [[DT-014-certification-body|certification bodies]] ([[SRC-060-no-training-prices-no-availability#Closing round|SRC-060, Q3]]).
