---
id: EIF-006
type: external-interface
title: Visitor statistics service
status: draft
created: 2026-12-17
updated: 2026-12-23
sources: ["[[SRC-035-context-systems]]"]
related: ["[[CTX-001-atrium-context]]", "[[GOAL-008-low-cost-of-ownership]]"]
tags: [external-interface]
partner: "Plausible (plausible.io), a service that counts visits without cookies, hosted by the vendor in the EU"
tier: support
short-title: "Visitor statistics"
flows: 
  - { data: "Page views", direction: outbound, format: "HTTPS, sent by the Plausible script in the page", trigger: "A visitor opens a page", label: "page views" }
  - { data: "Clicks on external links, file downloads, form submissions", direction: outbound, format: "HTTPS, sent by the Plausible script in the page", trigger: "A visitor clicks such a link or submits a form", label: "clicks and downloads" }
---

# Visitor statistics service

**Purpose.** Counts visits to the public site, so iSAQB learns which pages are used and where visitors come from. The service is [Plausible](https://plausible.io), hosted by the vendor, not by iSAQB (decision recorded 2026-12-23; the account: [atrium#47](https://github.com/isaqb-org/atrium/issues/47)).

**Flows.** The visitor's browser reports page views, clicks on external links, file downloads and form submissions (without their content) to Plausible. atrium receives nothing back. Plausible sets no cookies and stores nothing on the visitor's device ([data policy](https://plausible.io/data-policy)).

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> - Whether the data protection officer agrees that Plausible needs no consent.
> - Whether script and requests run through isaqb.org instead of plausible.io.
