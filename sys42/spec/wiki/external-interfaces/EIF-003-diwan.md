---
id: EIF-003
type: external-interface
title: DIWAN
status: draft
created: 2026-12-17
updated: 2027-01-01
sources: ["[[SRC-035-context-systems]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-073-context-notes]]"]
related: ["[[CTX-001-atrium-context]]", "[[DT-026-diwan]]", "[[DT-020-training-date]]", "[[DT-028-training-finder]]", "[[DT-030-provider-page]]", "[[ISS-013-how-does-atrium-get-the-training-data-from-diwan]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[ISS-037-how-do-the-training-dates-move-from-atrium-to-diwan]]", "[[FR-053-find-an-accredited-training]]"]
tags: [external-interface]
partner: "DIWAN, iSAQB's register of trainings and participants, where providers maintain their training dates"
tier: supply
short-title: "DIWAN"
flows: 
  - { data: "Training dates of all accredited trainings", direction: inbound, format: "open, see ISS-013", trigger: "A provider changes a training date in DIWAN", label: "training dates" }
---

# DIWAN

**Purpose.** Providers maintain their [[DT-020-training-date|training dates]] in [[DT-026-diwan|DIWAN]]; atrium shows them in the [[DT-028-training-finder|training finder]] and on the [[DT-030-provider-page|provider pages]] ([[DR-003-keep-provider-and-academic-partner-profiles-in-atrium|DR-003]]).

Until DIWAN goes live, providers maintain them in atrium ([[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]]).

**Flows.** Training dates flow from DIWAN to atrium. atrium sends nothing to DIWAN, except once when DIWAN goes live: the training dates entered in atrium until then ([[ISS-037-how-do-the-training-dates-move-from-atrium-to-diwan|ISS-037]]).

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> - How the training dates reach atrium: [[ISS-013-how-does-atrium-get-the-training-data-from-diwan|ISS-013]].
