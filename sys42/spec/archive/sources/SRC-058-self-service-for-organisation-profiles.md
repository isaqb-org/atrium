---
id: SRC-058
type: source
title: Self-service for organisation profiles
status: captured
created: 2026-12-31
updated: 2026-12-31
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/profile-self-service/organisation-profile-self-service.md"
captured: 2026-12-31
sha256: 4d41d2e8d557654f8cf8d746a6ce4d06ff336046639a1ca13a0bb64ebea9497f
captured-pages: ["[[DT-053-organisation-profile-app]]", "[[DR-011-separate-the-apps-for-organisation-and-member-profiles]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[FR-061-maintain-every-organisation-s-profile]]", "[[FR-062-take-over-the-existing-profiles]]", "[[FR-063-send-profile-changes-to-ldap]]", "[[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[DT-044-profile-repository]]", "[[DT-029-admin-apps]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[FR-014-manage-provider-accounts]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[FR-060-upload-a-logo]]", "[[FR-019-maintain-the-certification-body-profiles]]", "[[FR-044-edit-the-own-member-profile]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[QR-005-the-public-site-works-without-the-admin-app]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]", "[[QR-007-a-first-time-user-completes-a-profile-unaided]]", "[[QR-008-profile-data-never-breaks-the-site-build]]", "[[QR-009-every-profile-change-is-traceable]]", "[[EIF-002-isaqb-ldap-directory]]", "[[EIF-007-forgejo]]", "[[EIF-008-keycloak]]", "[[CTX-001-atrium-context]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[DT-030-provider-page]]", "[[DT-028-training-finder]]", "[[QR-003-every-core-task-by-keyboard-alone]]", "[[STK-007-editorial-team]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[ISS-040-where-are-member-profiles-stored]]", "[[ISS-045-how-does-a-personal-login-identify-roles-and-organisations]]", "[[RDM-002-first-version-of-the-provider-profile-self-service]]", "[[RDM-005-academic-partner-profile-self-service]]", "[[RDM-004-complete-provider-profile-self-service]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[ISS-035-what-can-people-change-under-master-data-self-service]]", "[[ISS-048-does-ldap-hold-website-contact-data-and-logo-of-an-organisat]]", "[[FR-046-show-the-supporting-members]]"]
---

# Self-service for organisation profiles

Draft for an app in which training providers and academic partners maintain their profiles, with rights, takeover of the data, exchange with LDAP and steps.

## Closing round
1. Who can log in to the first version of the app? → Training providers only. The profiles of academic partners are taken over too, and the editorial team maintains them until then.
2. What can the editorial team do in the first version? → Change, hide and restore. Deleting comes with the complete version.
3. Can an organisation restore an earlier state of its whole profile? → Yes, but it is not important. It comes with the complete version.
4. When does the preview of the whole profile come? → People see the preview while they edit. For the date, see question 9.
5. Who owns website, public email, phone and logo? → The product owner assumes that LDAP has and owns them too. To be checked, see [[ISS-048-does-ldap-hold-website-contact-data-and-logo-of-an-organisat|ISS-048]].
6. What happens in LDAP when a profile is deleted in the app? → The LDAP entry stays, and the next reading does not bring the profile back.
7. Does this close [[ISS-035-what-can-people-change-under-master-data-self-service|ISS-035]], and does the tile "Master data self-service" go? → Yes to both.
8. What may providers edit in the first version if LDAP also owns website, email, phone and logo? → All four, from the start. Later they are exchanged with LDAP like address and descriptions.
9. Does the preview belong to the first version? → Yes, all of it, the logo included. This replaces the answer to [[SRC-057-rules-for-uploaded-logos|question 3 of SRC-057]].
10. Which tiles lead to the app? → "Training Provider Data Maintenance", for people assigned to a provider in LDAP and for the editorial team, instead of "Training provider profile". "Academic partner profile" stays, and the editorial team sees it too.

## Decisions in the opening round
- SQLite replaces the profile repository ([[DR-012-keep-organisation-profiles-in-sqlite|DR-012]] replaces [[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own|DR-007]]).
- Organisations change address and descriptions themselves, and the changes go to LDAP ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]] replaces [[DR-005-split-profile-data-between-ldap-and-atrium|DR-005]]). How they get there stays open. An anti-corruption layer decouples the app from the details of LDAP.
- "Admin apps", in the plural, is the umbrella term for everything behind the login. The app for providers and academic partners is the "organisation profile app".
