---
id: ISS-042
type: issue
title: How does isaqb.org show the service status?
status: open
created: 2026-12-28
updated: 2026-12-28
sources: ["[[SRC-046-status-link-in-footer]]"]
related: ["[[FR-048-reach-the-service-status-from-the-footer]]", "[[STK-009-is-wg]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: human
owner: "[[STK-013-technical-owner]]"
resolved: null
---

# How does isaqb.org show the service status?

**What's unresolved.** How a page of isaqb.org shows the status of iSAQB's services from <https://status.isaqb.org/services> within its own layout. Gerrit/CTO recommends the solution.

**Affects.** [[FR-048-reach-the-service-status-from-the-footer|FR-048]]

**Context / evidence.** From [[SRC-046-status-link-in-footer|SRC-046]]:
- status.isaqb.org runs OpenStatusPage. [Its guide](https://github.com/Raphael-Penning/openstatuspage/blob/main/docs/guide/en/03-reverse-proxy.md#embedding-the-public-page) allows other sites to embed the public pages in an iframe.
- Our status page answers with `X-Frame-Options: DENY`, so browsers refuse to embed it. The header probably comes from iSAQB's proxy.
- An embedded page brings its own header and footer. The guide names no option to hide them.

**Options.**
1. Embed the page in an iframe: the proxy drops the header for the public pages and allows only isaqb.org to embed them. Little work, but two headers and footers.
2. Read the status from the public API of OpenStatusPage and show it in the design of isaqb.org: fits the layout, but more to build and maintain. The API sends no CORS header today, so the browser of a visitor cannot read it directly.
3. Only link to status.isaqb.org, the fallback in FR-048: no work, but outside the layout.

**Resolution.**
