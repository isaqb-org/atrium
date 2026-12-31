---
id: FR-061
type: functional-requirement
title: Maintain every organisation's profile
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-058-self-service-for-organisation-profiles]]", "[[SRC-060-no-training-prices-no-availability]]"]
related: ["[[DT-053-organisation-profile-app]]", "[[STK-007-editorial-team]]", "[[STK-008-operator]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-014-manage-provider-accounts]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[DR-006-publish-profile-changes-without-review]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[QR-009-every-profile-change-is-traceable]]", "[[EIF-002-isaqb-ldap-directory]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[CON-006-atrium-shows-no-training-prices-and-no-availability]]"]
tags: [functional-requirement, provider-profile, academic-partner-profile]
stereotype: agile
level: story
parent: ["[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]"]
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-002-excellent-usability]]"]
delivery:
delivery-checked:
---

# Maintain every organisation's profile

## Story

As the [[STK-007-editorial-team|editorial team]] I want **to change, hide, restore and delete the profile of any organisation**, so that **I can help organisations and correct mistakes**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** I am on the editorial team **then** I find and change every profile in the [[DT-053-organisation-profile-app|organisation profile app]], and the page shows clearly whose it is.
- **Given** the name of an organisation **then** I cannot change it either ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]]).
- **Given** a profile **then** the editorial team and the [[STK-008-operator|operator]] can hide it, show it again, restore an earlier state and delete it.
- **Given** a text contains an amount of money but no training price, for example the size of a project **then** I can publish it all the same ([[CON-006-atrium-shows-no-training-prices-and-no-availability|CON-006]], [[SRC-060-no-training-prices-no-availability#Closing round|SRC-060, Q2]]).
- **Given** I delete a profile **then** the app asks for two separate confirmations. The first says what disappears from isaqb.org, the second names the organisation. Cancelling either one changes nothing.
- **Given** a profile was deleted **then** the LDAP entry of the organisation stays, because the login depends on it, and the next reading of LDAP does not bring the profile back ([[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q6]]).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
