---
id: SRC-063
type: source
title: Usage statistics without cookies
status: captured
created: 2026-12-31
updated: 2026-12-31
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/usage-statistics-without-cookies.md"
captured: 2026-12-31
sha256: c8fcabe9d5f97f1ad8a5d1dc217e7005c0872442e90dfd70fc13ece01fd252fc
captured-pages: ["[[FR-064-count-the-visits-without-cookies]]", "[[ISS-049-may-isaqb-org-count-visits-without-consent]]", "[[ISS-050-who-looks-after-google-search-console-for-isaqb-org]]", "[[EIF-006-visitor-statistics-service]]", "[[CON-005-the-public-site-needs-no-consent-banner]]", "[[FR-036-show-the-usage-statistics-after-the-login]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
---

# Usage statistics without cookies

What isaqb.org counts with Plausible, by which rules, and what stays open. The note of 2026-12-16 was brought up to date before the capture.

## Closing round
1. Does counting belong to the first release, and how important is it? → Yes, with priority Should.
2. What if the data protection officer has not answered by the release? → The site starts with Plausible. It is changed or switched off if the officer objects.
3. Who is responsible for the question to the data protection officer? → The [[STK-012-product-owner|product owner]].
4. Is Google Search Console a requirement? → No, only an Issue ([[ISS-050-who-looks-after-google-search-console-for-isaqb-org|ISS-050]]). Its data does not appear on the statistics page for now.

## Decisions in the opening round
- Script and requests stay with plausible.io. There is no proxy on isaqb.org. That ad blockers hide some visits is accepted.
- Of the training finder, only the visits to its page are counted, not the filters people choose.
