---
id: FR-042
type: functional-requirement
title: Show the public members page
status: draft
created: 2026-12-24
updated: 2027-01-01
sources: ["[[SRC-044-members-page]]", "[[SRC-064-information-architecture-of-isaqb-org]]", "[[SRC-076-information-architecture-of-isaqb-org-version-1-1]]"]
related: ["[[DT-046-member-profile]]", "[[DT-004-member]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DT-034-content-tag]]", "[[FR-043-filter-the-members-by-body-and-training]]", "[[FR-045-leave-the-members-page]]", "[[FR-046-show-the-supporting-members]]", "[[ISS-041-may-members-be-listed-publicly-by-default]]", "[[CC-001-information-architecture]]"]
tags: [functional-requirement, member-profile]
stereotype: agile
level: story
parent: ["[[FR-041-members-page-and-member-self-service]]"]
building-blocks: []
priority: Should
lane: display
order:
goal: ["[[GOAL-001-atrium-vision]]"]
delivery:
delivery-checked:
---

# Show the public members page

## Story

As a **visitor or [[STK-003-member|member]]** I want **to see who the members of iSAQB are**, so that **I know the people behind the association**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the page `/about/members/` **then** it lists every active, passive and honorary [[STK-003-member|member]] who has not left it ([[FR-045-leave-the-members-page|FR-045]]), without a login ([[SRC-044-members-page#Decisions in the opening round|SRC-044]]).
- **Given** a member who has done nothing **then** the entry shows only the name and the roles in iSAQB bodies, such as board, council or a working group. In place of the photo it shows a neutral placeholder.
- **Given** a member who has filled in the [[DT-046-member-profile|member profile]] **then** the entry also shows the published fields.
- **Given** an honorary member **then** the entry says so. The page shows no other member status.
- **Given** any entry **then** it never shows a personal email address, phone number or postal address from iSAQB's records.
- **Given** a change of name, status or roles in the [[EIF-002-isaqb-ldap-directory|LDAP directory]] **then** the page follows within 24 hours.
- **Given** the page **then** all entries stand on one page, in alphabetical order by last name ([[SRC-044-members-page#Closing round|SRC-044, Q3]]).
- **Given** the overview page "About us" and the footer column "Association" **then** both link to the page, labelled "Members", in German "Mitglieder". The header and the More panel do not link to it ([[CC-001-information-architecture|CC-001]]).
- **Given** a member **then** there is no page for this member alone: the entry on the members page holds everything public, with website and social media links ([[SRC-076-information-architecture-of-isaqb-org-version-1-1#Decisions in the opening round|SRC-076]]).
- **Given** the site search **then** the page carries the main [[DT-034-content-tag|content tag]] "Page" and finds a member by name ([[SRC-044-members-page#Closing round|SRC-044, Q4]]).
- **Given** a search engine such as Google **then** the page asks it not to list the page (noindex).

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
