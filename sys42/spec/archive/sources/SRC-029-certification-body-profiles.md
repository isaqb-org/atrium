---
id: SRC-029
type: source
title: Certification body profiles
status: captured
created: 2026-12-16
updated: 2026-12-16
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/certification-path/certification-body-profiles.md"
captured: 2026-12-16
sha256: b0b16ccf94871b5acb2ca096842db72383b2f10e9e4f096772d9aba2f959aaa3
captured-pages: ["[[FR-017-certification-body-profiles]]", "[[FR-018-show-the-public-certification-body-page]]", "[[FR-019-maintain-the-certification-body-profiles]]", "[[DT-040-certification-body-page]]", "[[DT-041-exam-type]]", "[[DT-014-certification-body]]", "[[DT-016-training-provider]]", "[[DT-013-accreditation]]", "[[DT-010-expert-level]]", "[[DT-034-content-tag]]", "[[FR-010-show-the-partner-logo-marquee]]", "[[STK-007-editorial-team]]", "[[ISS-005-licensed-or-accredited-certification-bodies]]"]
---

# Certification body profiles

Collection note on the profiles of certification bodies: content, rules and open points, modelled on the provider profile.

## Closing round
1. Should or Must for the feature and its two stories? → Must for all three.
2. What happens when a body loses its licence? → Its page disappears, and its address redirects to the list of certification bodies.
3. Does the body's page say it is not the body's official website? → Yes, like the provider page, with a link to that website.
4. Is "100 % of licensed bodies have a complete profile in German and English at launch" the success metric? → Yes.

## Decisions in the opening round
- The iSAQB office (editorial team) maintains the profiles in atrium. Bodies have no logins, and there is no review step.
- Each certification body gets a page of its own.
- Its main content tag is a new one, "Certification body". No organisation can be both a certification body and a training provider.
- The profile has the fields the note proposes: name, website, email, postal address, description (at most 230 words, German and English required), logo, countries, exam languages, CPSA levels, exam types.
- Certification bodies examine the Foundation Level and the Advanced Level only, not the Expert Level.
- Exam types are online and on site, defined in a new domain term "exam type", distinct from training format.
- Certification bodies' logos do not appear in the partner logo marquee.
- Certification bodies are "licensed", not "accredited". This closes ISS-005.
