---
id: GOAL-007
type: goal
title: "Openness of code and architecture"
status: draft
created: 2026-11-25
updated: 2026-12-31
sources: ["[[SRC-008-technical-excellence]]", "[[SRC-025-site-repository-on-forgejo]]", "[[SRC-061-open-source-only]]"]
related: ["[[GOAL-006-technical-excellence-of-the-running-site]]", "[[DR-001-publish-the-whole-wiki-as-a-public-static-site]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[CON-007-atrium-is-made-of-open-source-software-only]]"]
tags: [goal]
stereotype: objective
parent: ["[[GOAL-001-atrium-vision]]"]
beneficiary: ["[[STK-004-certification-prospect]]", "[[STK-005-employer]]", "[[STK-006-alumni]]", "[[STK-003-member]]", "[[STK-002-trainer]]", "[[STK-001-training-provider]]", "[[STK-014-academic-partner]]", "[[STK-011-executive-board]]"]
metric: "Source code, arc42 documentation and decision records are public, built with open-source tools only"
baseline: 
target: "All three public. No licence costs for tools."
horizon: "At launch, then continuously"
short-title: "openness"
---

# Openness of code and architecture

## Objective   > follows [[PAM]], [[SMART]] (target and horizon set)

- **Purpose.** Others can see how atrium is built, so it serves as a role model architects can learn from.
- **Advantage.** Architects and the iSAQB community learn from a real system, and iSAQB avoids licence costs and vendor lock-in.
- **Metric.** Public source code, arc42 documentation and decision records, see `metric:`, `target:`, `horizon:`.

Exception: the [[DT-039-site-repository|site repository]] is not public. It is readable within iSAQB only ([[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]], [[SRC-025-site-repository-on-forgejo#Closing round|SRC-025, Q1]]). The atrium wiki, with its requirements, architecture and decisions, stays public.

Measured quality of the running site is the first half of being a role model: [[GOAL-006-technical-excellence-of-the-running-site]].

The limit that follows from this for the software used: [[CON-007-atrium-is-made-of-open-source-software-only|CON-007]].

**Parent.** see `parent:`.

## Impact

- **Addressed stakeholders:** see `beneficiary:`.
- **Served by:** projected from the FR backlinks.
