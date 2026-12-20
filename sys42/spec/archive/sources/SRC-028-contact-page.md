---
id: SRC-028
type: source
title: Contact page
status: captured
created: 2026-12-16
updated: 2026-12-16
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/isaqb-org-pages/contact.md"
captured: 2026-12-16
sha256: ed39ab9bbc40e894fdf4ec3454569ad006e23b02f69125f975de8655d5f8d27c
captured-pages: ["[[FR-016-find-the-right-contact-for-a-concern]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]", "[[ISS-022-who-hosts-the-isaqb-org-site]]", "[[ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement]]", "[[STK-008-operator]]", "[[STK-009-is-wg]]", "[[STK-010-external-it-support]]", "[[FR-014-manage-provider-accounts]]", "[[DT-002-isaqb-association]]", "[[DT-003-isaqb-gmbh]]"]
---

# Contact page

Collection note on today's isaqb.org contact page, with proposals for atrium's contact page.

## Closing round
1. Is the hosting answer a constraint or a decision record? → A constraint ([[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner|CON-004]]).
2. Does CON-004 cover the whole of atrium or only the public site? → All of atrium: the site and the admin app.
3. Is the iSAQB Infrastructure Working Group now atrium's operator? → Yes.
4. Does the contact page also show the postal addresses and the phone number? → Yes, as today.
5. Is the contact page a Should or a Must? → Must.
6. What happens to external IT support's share of the operator role? → The Infrastructure Working Group alone holds the role. External IT support works for it under contract.

## Decisions in the opening round
- The contact page offers email addresses only, no contact form.
- iSAQB's own infrastructure at Hetzner provides the web server, routing, backup, monitoring and updates. Details of the setup follow. This answers ISS-022.
- The page lists membership (association's office), press (GmbH's press address) and everything else (GmbH's general address). It sends questions about an exam or a certificate to the certification body, and questions about a booked training to the training provider.
- Email addresses appear plainly, as visible text and as a mailto link.
