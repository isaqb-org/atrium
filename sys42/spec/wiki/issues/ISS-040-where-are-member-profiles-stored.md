---
id: ISS-040
type: issue
title: Where are member profiles stored?
status: open
created: 2026-12-24
updated: 2026-12-26
sources: ["[[SRC-044-members-page]]"]
related: ["[[FR-041-members-page-and-member-self-service]]", "[[FR-044-edit-the-own-member-profile]]", "[[FR-045-leave-the-members-page]]", "[[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own]]", "[[DT-044-profile-repository]]", "[[DT-046-member-profile]]", "[[STK-013-technical-owner]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: agent
owner: "[[STK-013-technical-owner]]"
resolved: null
---

# Where are member profiles stored?

**What's unresolved.** Where does atrium store the part of a [[DT-046-member-profile|member profile]] that the member maintains: photo, company, city, short text, website and social media links?

**Affects.** [[FR-041-members-page-and-member-self-service|FR-041]], [[FR-044-edit-the-own-member-profile|FR-044]], [[FR-045-leave-the-members-page|FR-045]]

**Context / evidence.** [[DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own|DR-007]] stores the profiles of organisations as files in Git, and so does not cover personal data of members. Git keeps a deleted photo in its history until someone removes it there. [[FR-045-leave-the-members-page|FR-045]] requires that photo and texts are deleted when a member leaves the association ([[SRC-044-members-page#Closing round|SRC-044, Q1]]). GitHub: [isaqb-org/atrium issue 95](https://github.com/isaqb-org/atrium/issues/95).

**Options.**
1. A Git repository like that of the organisations, with a procedure that also removes data from the history: one way of storing for all profiles, but every deletion rewrites the history.
2. A database or file store behind the admin app, read by the site build: deletion is simple, but there is one more thing to run and back up.

**Resolution.** —
