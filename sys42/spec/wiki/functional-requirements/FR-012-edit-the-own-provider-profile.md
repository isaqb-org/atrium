---
id: FR-012
type: functional-requirement
title: "Edit the own provider profile"
status: draft
created: 2026-11-26
updated: 2027-01-01
sources: ["[[SRC-022-provider-profile]]", "[[SRC-027-provider-profile-pages]]", "[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-036-social-media-links-on-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-057-rules-for-uploaded-logos]]", "[[SRC-058-self-service-for-organisation-profiles]]", "[[SRC-060-no-training-prices-no-availability]]", "[[SRC-073-context-notes]]"]
related: ["[[DT-030-provider-page]]", "[[DT-029-admin-apps]]", "[[DT-037-partner-logo-marquee]]", "[[GOAL-005-multilingual-platform]]", "[[FR-011-provider-profile-maintenance]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[FR-015-show-the-public-provider-page]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-006-publish-profile-changes-without-review]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]", "[[QR-007-a-first-time-user-completes-a-profile-unaided]]", "[[ISS-024-how-does-ldap-hold-descriptions-in-several-languages]]", "[[FR-060-upload-a-logo]]", "[[DT-053-organisation-profile-app]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[FR-061-maintain-every-organisation-s-profile]]", "[[FR-062-take-over-the-existing-profiles]]", "[[FR-063-send-profile-changes-to-ldap]]", "[[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how]]", "[[CON-006-atrium-shows-no-training-prices-and-no-availability]]"]
tags: [functional-requirement, provider-profile]
stereotype: agile
level: story
parent: ["[[FR-011-provider-profile-maintenance]]"]
building-blocks: []
priority: Should
lane: platform
order: 2
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Edit the own provider profile

## Story

As a [[STK-001-training-provider|training provider]] I want **to create and update my profile myself**, so that **I need not ask iSAQB for every change**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I am logged in to the [[DT-053-organisation-profile-app|organisation profile app]] **then** I can create and update my own profile, and no other ([[QR-004-every-account-reaches-only-its-own-profile|QR-004]]).
- **Given** I log in and my organisation has no profile yet **then** I create it, with the fields from LDAP already filled in.
- **Given** my profile **then** I edit the postal address, the descriptions, the logo and its alternative text, the website link, the public contact email, phone, social media links and training formats ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]]).
- **Given** the name **then** it is shown but cannot be edited. A text right at the field, visible without a click, says that the name is changed only in iSAQB's directory (LDAP), and to ask the iSAQB office. The address of the page (URL) stays when the name changes.
- **Given** the app cannot send changes to LDAP yet **then** postal address and descriptions are read-only, too ([[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how|ISS-047]]).
- **Given** I belong to several organisations **then** I choose one first, and every page shows which one I am working for.
- **Given** a change to a profile after launch **then** it is published only with name, logo, postal address and website link. All other fields are optional ([[SRC-038-login-on-the-public-site#Closing round|SRC-038, Q6]]).
- **Given** the training formats **then** I choose any of classroom, online/remote and eLearning, or none.
- **Given** a profile **then** phone and social media links are optional ([attributes in atrium issue 21](https://github.com/isaqb-org/atrium/issues/21#issuecomment-7565883601)).
- **Given** the social media links **then** I enter at most five and choose the networks myself; atrium excludes no network ([[SRC-036-social-media-links-on-isaqb-org#Decisions in the opening round|SRC-036]]).
- **Given** no alternative text for the logo **then** the provider's name is used.
- **Given** the postal address **then** country and city are taken from it, and I do not enter them again.
- **Given** the accredited CPSA trainings of my profile **then** iSAQB sets them after accreditation, and I cannot change them. The app shows them and says whom to ask.
- **Given** the description **then** it is optional in every language; a language without one falls back to English ([[GOAL-005-multilingual-platform|GOAL-005]]). It is kept in step with LDAP ([[FR-026-copy-ldap-data-into-the-profiles|FR-026]], [[FR-063-send-profile-changes-to-ldap|FR-063]], [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]]).
- **Given** the description **then** it has at most 230 words per language. The app checks this when I change it. A longer text from LDAP or from the takeover ([[FR-062-take-over-the-existing-profiles|FR-062]]) stays as it is until then.
- **Given** a place that needs a short text, such as search results or a teaser **then** atrium takes it from the beginning of the description. There is no second field for it ([[SRC-073-context-notes#Decisions in the opening round|SRC-073]]).
- **Given** the logo **then** the rules for uploading a logo apply ([[FR-060-upload-a-logo|FR-060]]). One file serves the marquee and the provider page; atrium scales it.
- **Given** I change my profile **then** I see the whole profile as it will appear, logo included, while I edit ([[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q9]]). Nothing is public until I choose "Publish".
- **Given** a value breaks a rule **then** the app says which one, next to the field, and does not publish.
- **Given** a text in my profile **then** it names no prices and no free seats, and the app says so at the field. If the text contains an amount of money, such as "€", "$", "EUR" or "Euro", the app refuses to publish it and says why ([[CON-006-atrium-shows-no-training-prices-and-no-availability|CON-006]], [[SRC-060-no-training-prices-no-availability#Closing round|SRC-060, Q1]]).
- **Given** someone else has changed the same profile since I opened it **then** nothing is overwritten, and I see what differs.
- **Given** I publish a valid change **then** it is public within one hour, without review, whether LDAP is available or not ([[DR-006-publish-profile-changes-without-review|DR-006]], [[QR-006-a-profile-change-is-public-within-one-hour|QR-006]]).
- **Given** a published change **then** I can restore an earlier state of my profile ([[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q3]]).
- **Given** I want my profile removed **then** I request deletion in the app, and the operator or the editorial team deletes it ([[FR-061-maintain-every-organisation-s-profile|FR-061]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> - Who enters the accredited CPSA trainings: [[ISS-014-who-enters-a-provider-s-accredited-cpsa-trainings|ISS-014]].
> - Whether the app may send changes to LDAP: [[ISS-047-may-the-organisation-profile-app-write-to-ldap-and-how|ISS-047]].
> - How LDAP holds descriptions in several languages: [[ISS-024-how-does-ldap-hold-descriptions-in-several-languages|ISS-024]].

## History

> 230-word hard limit kept from today's longest profiles on isaqb.org, by the human, 2026-11-26. Logo formats and sizes proposed by the agent.
