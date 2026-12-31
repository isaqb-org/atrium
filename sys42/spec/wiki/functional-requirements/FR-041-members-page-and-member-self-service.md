---
id: FR-041
type: functional-requirement
title: Members page and member self-service
status: draft
created: 2026-12-24
updated: 2026-12-24
sources: ["[[SRC-044-members-page]]"]
related: ["[[STK-003-member]]", "[[STK-011-executive-board]]", "[[DT-004-member]]", "[[DT-046-member-profile]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DR-005-split-profile-data-between-ldap-and-atrium]]", "[[DR-006-publish-profile-changes-without-review]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[ISS-039-does-ldap-hold-the-member-data-that-the-members-page-needs]]", "[[ISS-040-where-are-member-profiles-stored]]", "[[ISS-041-may-members-be-listed-publicly-by-default]]", "[[RDM-007-members-page-with-self-service]]"]
tags: [functional-requirement, member-profile]
stereotype: agile
level: feature
parent: []
building-blocks: []
priority: Should
lane: platform
order:
goal: ["[[GOAL-001-atrium-vision]]"]
delivery:
delivery-checked:
---

# Members page and member self-service

## Story

As a [[STK-003-member|member]] I want **to appear on isaqb.org with the entry I choose, and to look up the other members**, so that **I feel part of the association and others find me**.

**PROBLEM / GOAL**

Today isaqb.org says how many members iSAQB has, but not who they are. The [[STK-011-executive-board|executive board]] wants a members page back, so that members identify more strongly with the association.

**Requirements in short.**
- A public page lists the members ([[FR-042-show-the-public-members-page|FR-042]]), with filters ([[FR-043-filter-the-members-by-body-and-training|FR-043]]) and a section for supporting members ([[FR-046-show-the-supporting-members|FR-046]]).
- Active, passive and honorary members are listed by default, without having to do anything ([[SRC-044-members-page#Decisions in the opening round|SRC-044]]).
- Members edit their own [[DT-046-member-profile|member profile]] ([[FR-044-edit-the-own-member-profile|FR-044]]) and can leave the page at any time ([[FR-045-leave-the-members-page|FR-045]]).
- iSAQB maintains name, member status, roles in bodies and trainings a member is accredited for, in the [[EIF-002-isaqb-ldap-directory|LDAP directory]].

**Success metric(s).**
- Six months after the page goes live, at least 50 % of the listed members have added a photo. This is a first target ([[SRC-044-members-page#Closing round|SRC-044, Q7]]).

**Scope.** in: the public page, the self-service, leaving the page · out: applying for membership, a members-only area.

## Hierarchy

- **Parent:** none.
- **Children:** projected from the `parent:` backlinks.

> [!note] Open points
> - Whether the [[EIF-002-isaqb-ldap-directory|LDAP directory]] holds the member data the page needs: [[ISS-039-does-ldap-hold-the-member-data-that-the-members-page-needs|ISS-039]].
> - Where member profiles are stored: [[ISS-040-where-are-member-profiles-stored|ISS-040]].
> - Whether members may be listed publicly by default: [[ISS-041-may-members-be-listed-publicly-by-default|ISS-041]].
