---
id: DR-011
type: decision-record
title: Separate the apps for organisation and member profiles
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-029-admin-apps]]", "[[DT-053-organisation-profile-app]]", "[[DT-046-member-profile]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[FR-044-edit-the-own-member-profile]]", "[[ISS-040-where-are-member-profiles-stored]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-31
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[FR-041-members-page-and-member-self-service]]", "[[FR-045-leave-the-members-page]]", "[[GOAL-008-low-cost-of-ownership]]"]
amends: []
superseded-by: []
---

# Separate the apps for organisation and member profiles

> follows [[MADR]]

## Context and Problem Statement

Training providers and academic partners maintain a profile of their organisation ([[FR-011-provider-profile-maintenance|FR-011]], [[FR-024-academic-partner-profile-maintenance|FR-024]]). Members are to maintain a profile of themselves later ([[FR-041-members-page-and-member-self-service|FR-041]]). How many applications does this take?

## Decision Drivers

- A member profile is about a person. It needs consent, a way to switch it off and real deletion ([[FR-045-leave-the-members-page|FR-045]]).
- Profiles of providers and academic partners are nearly the same: name, address, logo and links.
- Every application has to be run and updated ([[GOAL-008-low-cost-of-ownership|GOAL-008]]).

## Considered Options

1. One app for all three groups.
2. Two apps: one for organisations, one for members.
3. Three apps.

## Decision Outcome

Chosen option: **2, two apps**, because the dividing line is organisation or person. The [[DT-053-organisation-profile-app|organisation profile app]] comes first, the member app later.

### Consequences

- Good: personal data of members stays apart from public data of companies, with its own rules for deletion.
- Good: someone who works for a provider and is a member has one login and two profiles, and needs no special case.
- Good: academic partners can move to an app of their own later. The app stores the kind of organisation with each profile and keeps rules, export and rights per kind.
- Bad: two apps to run instead of one.

## Pros and Cons of the Options

| | 1: one app | 2: two apps | 3: three apps |
|---|---|---|---|
| Fits the data | organisations and people mixed | yes | yes |
| Personal data | in the same database as company data | separate | separate |
| Apps to run | 1 | 2 | 3 |
| Code written twice | none | little, if the LDAP part is shared | much |

## More Information

The names of the apps: [[SRC-058-self-service-for-organisation-profiles#Decisions in the opening round|SRC-058]].
