---
id: ISS-037
type: issue
title: How do the training dates move from atrium to DIWAN?
status: open
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-038-login-on-the-public-site]]"]
related: ["[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[EIF-003-diwan]]", "[[DT-020-training-date]]", "[[DT-026-diwan]]", "[[ISS-013-how-does-atrium-get-the-training-data-from-diwan]]", "[[ISS-036-how-does-the-interim-service-store-and-publish-training-date]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: null
---

# How do the training dates move from atrium to DIWAN?

**What's unresolved.** When [[DT-026-diwan|DIWAN]] goes live, the [[DT-020-training-date|training dates]] entered in atrium are handed over to it ([[SRC-038-login-on-the-public-site#Closing round|SRC-038, Q3]]). In which format, by whom, and can DIWAN import them?

**Affects.** [[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]], [[EIF-003-diwan|DIWAN]]

**Context / evidence.** Only the DIWAN team can say what DIWAN can import. The opposite direction, from DIWAN to atrium, is [[ISS-013-how-does-atrium-get-the-training-data-from-diwan|ISS-013]].

**Options.**
1. atrium exports all current dates once, and DIWAN imports them.
2. The operator enters or corrects them in DIWAN by hand, if DIWAN has no import.

**Resolution.** —
