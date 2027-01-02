---
id: ISS-054
type: issue
title: Does the check of CON-005 read every built page?
status: open
created: 2027-01-02
updated: 2027-01-02
sources: ["[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[CON-005-the-public-site-needs-no-consent-banner]]", "[[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its]]", "[[ISS-027-what-do-the-automated-tests-in-the-build-check]]", "[[DT-039-site-repository]]"]
tags: [issue]
severity: minor
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: null
---

# Does the check of CON-005 read every built page?

**What's unresolved.** [[CON-005-the-public-site-needs-no-consent-banner|CON-005]] asks for a test that opens each page type in an empty browser. Whether it also asks for a check of every built page is open.

**Affects.** [[CON-005-the-public-site-needs-no-consent-banner|CON-005]], [[ISS-027-what-do-the-automated-tests-in-the-build-check|ISS-027]]

**Context / evidence.** The test of each page type did not notice that six terms of the glossary loaded a picture from public.isaqb.org, on their English and German pages ([[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its|DR-015]]). It opened a term without a picture. [isaqb.org-site#163](https://forgejo.isaqb.org/atrium/isaqb.org-site/pulls/163) adds a check that reads every built page. It fails when a page loads a picture, a script, a frame or a media file from another domain than the visitor statistics service. The pull request was open on 2027-01-02. The question was put in the closing round of [[SRC-077-decisions-of-the-product-owner-on-2027-01-02#Closing round|SRC-077, Q5]] and got no answer.

**Options.**
1. CON-005 asks for both (recommended by the agent). The browser test sees cookies and browser storage. The check of every page sees each load that the HTML of a page names, also on a page with rare content.
2. CON-005 keeps the test of each page type only. A page with rare content can then load from another domain without notice.

**Resolution.** —
