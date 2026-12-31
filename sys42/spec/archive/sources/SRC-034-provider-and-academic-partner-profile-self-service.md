---
id: SRC-034
type: source
title: Provider and academic-partner profile self-service
status: captured
created: 2026-12-17
updated: 2026-12-17
tags: [source]
source-type: ticket
origin: "sys42/spec/archive/captured/profile-self-service.md"
captured: 2026-12-17
sha256: 4fa69540b7d8c40422eebff59335f43c860b2dec9d18c020b2d06755dd3ab1b0
captured-pages: ["[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-006-publish-profile-changes-without-review]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[DT-044-profile-repository]]", "[[EIF-002-isaqb-ldap-directory]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[QR-005-the-public-site-works-without-the-admin-app]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]", "[[QR-007-a-first-time-user-completes-a-profile-unaided]]", "[[QR-008-profile-data-never-breaks-the-site-build]]", "[[QR-009-every-profile-change-is-traceable]]", "[[FR-010-show-the-partner-logo-marquee]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-014-manage-provider-accounts]]", "[[DT-006-reviewer]]", "[[DT-029-admin-apps]]", "[[DT-030-provider-page]]", "[[STK-007-editorial-team]]", "[[STK-014-academic-partner]]", "[[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings]]"]
---

# Provider and academic-partner profile self-service

GitHub issues isaqb-org/atrium [#21](https://github.com/isaqb-org/atrium/issues/21) and [#22](https://github.com/isaqb-org/atrium/issues/22) with their comments, plus a note from the discussion of the self-service for provider and academic-partner profiles.

## Closing round
1. The 230-word limit for descriptions, now that they come from LDAP? → The operator keeps to it when maintaining LDAP; atrium does not check it.
2. How is the operator notified of profile changes? → A weekly email listing every changed profile, each with a link to the change.
3. Languages and length of an academic partner's short description? → German and English required, at most 80 words each.
4. How do an academic partner's geo-coordinates get into the profile? → atrium computes them from the postal address; the partner can correct them.
5. Logo rules for academic partners? → The same as for training providers.
6. Measures and priorities of QR-004 to QR-009? → Accepted as written.
7. How do we ask GerritB about ISS-024 and ISS-014? → One comment on GitHub issue #21 that links both.
8. Success metric of FR-024 (all of today's academic partners have a profile at launch)? → Accepted.
9. What happens to the requirement for a review before publication (FR-013)? → The page is deleted.
10. Who may read the profile repository? → The members of the atrium organisation on Forgejo, the operators, the site build and invited collaborators.

## Decisions in the opening round
- Name, postal address and descriptions in all languages come from LDAP, read-only in atrium; the operator changes them in LDAP. LDAP can hold descriptions in several languages; how it marks the language is open ([[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]]).
- LDAP records accreditations per trainer only, so where a provider's accredited CPSA trainings come from stays open ([[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]]); ask GerritB.
- Providers edit logo and alternative text, website, public contact email, phone, social media links and training formats.
- Academic partners follow the same rules as providers. They edit logo and alternative text, website, geo-coordinates, CPSA curricula taught and a short description.
- A provider requests deletion; the operator deletes.
- The contact person for iSAQB is the LDAP account; no personal contact data in git.
- A scheduled job copies the LDAP fields into the profiles without review; LDAP changes are public within 24 hours.
- No reviewer: iSAQB has no organizational capacity for manual reviews. Valid changes are published directly; the operator is notified and can revert a change.
- A saved change is public within one hour.
- Profiles are stored as files in git, in a profile repository of their own on iSAQB's Forgejo, read by the Astro site build; no database for 100 to 500 profiles that change about once a year.
