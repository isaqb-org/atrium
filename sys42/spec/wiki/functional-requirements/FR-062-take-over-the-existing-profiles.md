---
id: FR-062
type: functional-requirement
title: Take over the existing profiles
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-053-organisation-profile-app]]", "[[STK-007-editorial-team]]", "[[DT-039-site-repository]]", "[[EIF-002-isaqb-ldap-directory]]", "[[DR-012-keep-organisation-profiles-in-sqlite]]", "[[DR-013-sync-address-and-descriptions-with-ldap-in-both-directions]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[FR-060-upload-a-logo]]"]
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

# Take over the existing profiles

## Story

As the [[STK-007-editorial-team|editorial team]] I want **the existing profiles to be taken over into the [[DT-053-organisation-profile-app|organisation profile app]]**, so that **organisations find their profile there and need not enter it again**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the first start of the app **then** the profiles come from the content of isaqb.org, in every language it has, with their logos.
- **Given** the takeover **then** a check first lists every problem and changes nothing. The import itself takes everything or nothing, and it can be repeated.
- **Given** a description longer than the limit **then** it is taken over as it is. The limit applies from the first change on.
- **Given** the takeover is done **then** profiles are changed in the app only, no longer in the [[DT-039-site-repository|site repository]].
- **Given** the app is connected to the [[EIF-002-isaqb-ldap-directory|LDAP directory]] **then** each organisation is linked to its LDAP entry once, by a stable key. Names are only a hint for finding the pair, and a person confirms it.
- **Given** the website and LDAP differ at the first comparison, or an organisation exists on one side only **then** a list shows it, and the editorial team decides. Neither side is overwritten automatically.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
