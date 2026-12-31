---
id: DR-012
type: decision-record
title: Keep organisation profiles in SQLite
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[DR-011-separate-the-apps-for-organisation-and-member-profiles]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[DT-053-organisation-profile-app]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[FR-062-take-over-the-existing-profiles]]", "[[ISS-040-where-are-member-profiles-stored]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-31
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[QR-005-the-public-site-works-without-the-admin-app]]", "[[QR-008-profile-data-never-breaks-the-site-build]]", "[[QR-009-every-profile-change-is-traceable]]", "[[GOAL-008-low-cost-of-ownership]]"]
amends: []
superseded-by: []
---

# Keep organisation profiles in SQLite

> follows [[MADR]]

## Context and Problem Statement

[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own|DR-007]] stores the profiles as files in a Git repository of their own, because few records with rare changes need no database. Two needs were not weighed there: changes that wait for LDAP must be stored, and so must the last state both sides agreed on ([[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions|DR-013]]). Where does the [[DT-053-organisation-profile-app|organisation profile app]] keep the profiles?

## Decision Drivers

- Few records and rare changes: about 110 organisations ([[GOAL-008-low-cost-of-ownership|GOAL-008]]).
- Every change is traceable and can be reverted ([[QR-009-every-profile-change-is-traceable|QR-009]]).
- The public site does not depend on the app ([[QR-005-the-public-site-works-without-the-admin-app|QR-005]]).
- A profile change and the job to deliver it to LDAP must be stored together or not at all.

## Considered Options

1. Files in a profile repository, as in [[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own|DR-007]].
2. An SQLite database inside the app.

## Decision Outcome

Chosen option: **2, SQLite**, because it also holds the state of the exchange with LDAP, and the app for training dates already works this way ([[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]]). The site build reads an export of the published profiles, with a version number and public fields only.

### Consequences

- Good: no database server and no second repository to run.
- Good: a change and its delivery to LDAP are stored in one step.
- Good: the site build needs only the export. If the app is down, it uses the last good one.
- Bad: change history, restore and backup came with Git. The app has to provide them.
- Bad: a published change must start a site build.

## More Information

Replaces [[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own|DR-007]], decided in [[SRC-058-self-service-for-organisation-profiles#Decisions in the opening round|SRC-058]].
