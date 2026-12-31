---
id: FR-017
type: functional-requirement
title: Certification body profiles
status: draft
created: 2026-12-16
updated: 2026-12-31
sources: ["[[SRC-029-certification-body-profiles]]", "[[SRC-030-list-of-certification-bodies]]", "[[SRC-036-social-media-links-on-isaqb-org]]", "[[SRC-060-no-training-prices-no-availability]]"]
related: ["[[DT-014-certification-body]]", "[[DT-040-certification-body-page]]", "[[DT-041-exam-type]]", "[[STK-007-editorial-team]]", "[[STK-004-certification-prospect]]", "[[DT-034-content-tag]]", "[[FR-011-provider-profile-maintenance]]", "[[DT-037-partner-logo-marquee]]", "[[ISS-005-licensed-or-accredited-certification-bodies]]", "[[ISS-026-who-edits-the-certification-body-profiles]]", "[[CON-006-atrium-shows-no-training-prices-and-no-availability]]"]
tags: [functional-requirement, certification-body]
stereotype: agile
level: feature
parent: []
building-blocks: []
priority: Must
lane: display
order: 3
goal: ["[[GOAL-004-clear-path-to-certification]]"]
delivery:
delivery-checked:
---

# Certification body profiles

## Story

As a [[STK-004-certification-prospect|certification prospect]] I want **to see which certification bodies hold CPSA exams, where, in which languages and in which form**, so that **I can choose where to take my exam**.

**PROBLEM / GOAL**

Every licensed [[DT-014-certification-body|certification body]] has a profile and a [[DT-040-certification-body-page|certification body page]] of its own. Today's isaqb.org lists the bodies, but only with JavaScript. The [[STK-007-editorial-team|editorial team]] maintains the profiles, because there are few bodies and they change rarely.

**Requirements in short.**

- Every licensed certification body has a public page ([[FR-018-show-the-public-certification-body-page|FR-018]]).
- One table lists all licensed bodies in alphabetical order. Filters narrow it when JavaScript is on ([[FR-020-show-the-list-of-certification-bodies|FR-020]]).
- A profile has name, website link, contact email, postal address, a description in German and English, a logo, the countries the body holds exams in, its exam languages, the CPSA levels it examines and its [[DT-041-exam-type|exam types]].
- No prices in the profiles. atrium shows the fee of the Advanced Level exam, which iSAQB sets, once on the certification path page. The fee of the Foundation Level exam varies by country, and atrium refers to the certification bodies for it ([[CON-006-atrium-shows-no-training-prices-and-no-availability|CON-006]], [[SRC-060-no-training-prices-no-availability#Closing round|SRC-060, Q3]]).
- The editorial team enters and updates the profiles. Bodies have no login, and there is no review step. A body that loses its licence loses its page ([[FR-019-maintain-the-certification-body-profiles|FR-019]]).
- Certification bodies' logos do not appear in the [[DT-037-partner-logo-marquee|partner logo marquee]].

**Success metric(s).**

At launch, 100 % of licensed certification bodies have a complete profile in German and English.

**Scope.** in: profiles, public pages, maintenance by the editorial team · out: exam registration, exam fees, logins for certification bodies.

## Hierarchy

- **Parent:** none.
- **Children:** projected from the `parent:` backlinks.

> [!note] Open points
> - Who edits the certification body profiles: [[ISS-026-who-edits-the-certification-body-profiles|ISS-026]].
