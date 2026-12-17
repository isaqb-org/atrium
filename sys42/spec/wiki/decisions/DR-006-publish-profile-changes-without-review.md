---
id: DR-006
type: decision-record
title: Publish profile changes without review
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]"]
related: ["[[DT-006-reviewer]]", "[[FR-014-manage-provider-accounts]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]", "[[QR-008-profile-data-never-breaks-the-site-build]]", "[[QR-009-every-profile-change-is-traceable]]", "[[STK-007-editorial-team]]"]
tags: [decision-record]
aliases: []
kind: business
decided: 2026-12-17
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]"]
amends: []
superseded-by: []
---

# Publish profile changes without review

> follows [[MADR]]

## Context and Problem Statement

Until now, a [[DT-006-reviewer|reviewer]] was to check every profile change before it goes public. iSAQB has no organizational capacity for manual reviews. How do profile changes reach the public site?

## Decision Drivers

- No one at iSAQB can check profile changes regularly.
- Profiles change rarely: each provider about once a year.
- Inappropriate content must be removable quickly once noticed.

## Considered Options

1. Every change waits for a reviewer.
2. Every valid change is published directly; the admin app checks the rules it can check automatically, the operator is notified of changes and can revert one.

## Decision Outcome

Chosen option: **2, publish directly**, because there is no capacity for option 1. This applies to training providers and academic partners alike.

### Consequences

- Good: a change is public within an hour ([[QR-006-a-profile-change-is-public-within-one-hour|QR-006]]); nobody has to review.
- Bad: inappropriate content can be public until the operator notices it.
- Neutral: the requirement for a review before publication is dropped. The [[DT-006-reviewer|reviewer]] no longer checks profiles. The operator is notified of changes and can revert them ([[FR-014-manage-provider-accounts|FR-014]], [[QR-009-every-profile-change-is-traceable|QR-009]]).

## More Information

Decided in the opening round of [[SRC-034-provider-and-academic-partner-profile-self-service#Decisions in the opening round|SRC-034]].
