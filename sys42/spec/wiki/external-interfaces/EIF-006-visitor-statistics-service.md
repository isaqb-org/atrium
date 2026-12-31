---
id: EIF-006
type: external-interface
title: Visitor statistics service
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-035-context-systems]]", "[[SRC-040-statistics-for-the-board-the-cto-and-atrium-members]]", "[[SRC-048-statistics-in-atrium]]", "[[SRC-059-no-consent-banner-usage-measurement-without-cookies]]", "[[SRC-063-usage-statistics-without-cookies]]"]
related: ["[[CTX-001-atrium-context]]", "[[GOAL-008-low-cost-of-ownership]]", "[[FR-036-show-the-usage-statistics-after-the-login]]", "[[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible]]", "[[ISS-044-how-does-the-server-keep-the-statistics-page-and-its-shared]]", "[[CON-005-the-public-site-needs-no-consent-banner]]", "[[FR-064-count-the-visits-without-cookies]]", "[[ISS-049-may-isaqb-org-count-visits-without-consent]]"]
tags: [external-interface]
partner: "Plausible (plausible.io), a service that counts visits without cookies, hosted by the vendor in the EU"
tier: support
short-title: "Visitor statistics"
flows: 
  - { data: "Page views", direction: outbound, format: "HTTPS, sent by the Plausible script in the page", trigger: "A visitor opens a page", label: "page views" }
  - { data: "Clicks on external links, file downloads, form submissions", direction: outbound, format: "HTTPS, sent by the Plausible script in the page", trigger: "A visitor clicks such a link or submits a form", label: "clicks and downloads" }
---

# Visitor statistics service

**Purpose.** Counts visits to iSAQB's websites, so iSAQB learns which pages are used and where visitors come from. The service is [Plausible](https://plausible.io), hosted by the vendor, not by iSAQB (decision recorded 2026-12-23; the account: [atrium#47](https://github.com/isaqb-org/atrium/issues/47)).

**Flows.** The visitor's browser reports page views, clicks on external links, file downloads and form submissions (without their content) to Plausible. A click to a [[DT-016-training-provider|training provider]] is reported without its target address. atrium fetches no numbers: the statistics page behind the login embeds Plausible's dashboards through [shared links](https://plausible.io/docs/shared-links), and the reader's browser loads them from plausible.io ([[FR-036-show-the-usage-statistics-after-the-login|FR-036]], [[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible|ISS-038]]). Plausible sets no cookies and stores nothing on the visitor's device ([data policy](https://plausible.io/data-policy)). Script and requests go to plausible.io directly, without a proxy on isaqb.org ([[SRC-063-usage-statistics-without-cookies#Decisions in the opening round|SRC-063]]). What is counted: [[FR-064-count-the-visits-without-cookies|FR-064]].

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> - Whether the data protection officer agrees that Plausible needs no consent: [[ISS-049-may-isaqb-org-count-visits-without-consent|ISS-049]].
