---
id: CON-005
type: constraint
title: The public site needs no consent banner
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-059-no-consent-banner-usage-measurement-without-cookies]]", "[[SRC-063-usage-statistics-without-cookies]]"]
related: ["[[EIF-006-visitor-statistics-service]]", "[[EIF-005-map-provider]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[DT-002-isaqb-association]]", "[[DT-029-admin-apps]]", "[[FR-036-show-the-usage-statistics-after-the-login]]", "[[ISS-027-what-do-the-automated-tests-in-the-build-check]]", "[[FR-064-count-the-visits-without-cookies]]", "[[ISS-049-may-isaqb-org-count-visits-without-consent]]"]
tags: [constraint]
category: legal
---

# The public site needs no consent banner

**Constraint.** The public site works without a consent banner. It stores on a visitor's device only what a function the visitor asked for strictly needs (§ 25(2) TDDDG). This covers cookies, local storage and anything similar.

- The public site sets no cookies, neither its own nor those of others.
- The [[DT-029-admin-apps|admin apps]] set one session cookie, only after the login.
- The language is part of the address ([[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]]). The browser remembers it only after the visitor has switched it ([[SRC-059-no-consent-banner-usage-measurement-without-cookies#Decisions in the opening round|SRC-059]]).
- Usage is measured without cookies and without other storage that needs consent.
- Opening a page loads nothing from other domains, except the script of the [[EIF-006-visitor-statistics-service|visitor statistics service]]. Videos, maps and social media are linked, or load on a click.
- Fonts and scripts come from atrium itself, not from an external CDN.

**Rationale / origin.** The former isaqb.org showed a cookie consent popup, and the [[DT-002-isaqb-association|iSAQB association]] wants it gone.

**Impact.** Rules out usage measurement with consent, and embedded content that loads with the page. A test in the build of the site opens each page type in an empty browser. It fails if the page sets a cookie, writes to browser storage, or loads anything from another domain than the visitor statistics service ([[SRC-059-no-consent-banner-usage-measurement-without-cookies#Closing round|SRC-059, Q1]]).

> [!note] Open points
> - Whether the data protection officer confirms this reading of § 25 TDDDG. This is not legal advice. For the visitor statistics: [[ISS-049-may-isaqb-org-count-visits-without-consent|ISS-049]].
