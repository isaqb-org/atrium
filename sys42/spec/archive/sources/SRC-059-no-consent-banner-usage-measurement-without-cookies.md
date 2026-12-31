---
id: SRC-059
type: source
title: No consent banner, usage measurement without cookies
status: captured
created: 2026-12-31
updated: 2026-12-31
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/constraints/no-consent-banner.md"
captured: 2026-12-31
sha256: b53f3631f037203e16d544929618223315c9add0140516f1acea9df4c1f6b44a
captured-pages: ["[[CON-005-the-public-site-needs-no-consent-banner]]", "[[EIF-006-visitor-statistics-service]]", "[[EIF-005-map-provider]]", "[[ISS-027-what-do-the-automated-tests-in-the-build-check]]"]
---

# No consent banner, usage measurement without cookies

What the public site may store on a visitor's device and load from other domains, so that it needs no consent banner.

## Closing round
1. Should an automated test check that no page sets a cookie or loads anything from outside? → Yes, in the build of the site.

## Decisions in the opening round
- Two things that the site does are allowed as named exceptions: every page loads the Plausible script, and the browser remembers the language once a visitor has switched it. Everything else in the note stays strict. Which measurement is needed is no longer open: it is Plausible ([[EIF-006-visitor-statistics-service|EIF-006]]).
