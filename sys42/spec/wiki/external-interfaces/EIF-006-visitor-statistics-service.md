---
id: EIF-006
type: external-interface
title: Visitor statistics service
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-035-context-systems]]"]
related: ["[[CTX-001-atrium-context]]", "[[GOAL-008-low-cost-of-ownership]]"]
tags: [external-interface]
partner: "A service that counts visits without cookies, not chosen yet; Plausible is the proposal"
tier: support
short-title: "Visitor statistics"
flows: 
  - { data: "Page views", direction: outbound, format: "open", trigger: "A visitor opens a page", label: "page views" }
---

# Visitor statistics service

**Purpose.** Counts visits to the public site, so iSAQB learns which pages are used and where visitors come from. Plausible is proposed; which service, and whether it is hosted by the vendor or by iSAQB, is decided later.

**Flows.** atrium reports page views; it receives nothing back.

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> - Which service and where it is hosted: decided later.
