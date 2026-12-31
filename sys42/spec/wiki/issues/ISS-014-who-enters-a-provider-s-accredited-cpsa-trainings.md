---
id: ISS-014
type: issue
title: Who enters a provider's accredited CPSA trainings?
status: open
created: 2026-12-16
updated: 2026-12-31
sources: ["[[SRC-027-provider-profile-pages]]", "[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-035-context-systems]]"]
related: ["[[FR-012-edit-the-own-provider-profile]]", "[[FR-015-show-the-public-provider-page]]", "[[STK-008-operator]]", "[[DT-013-accreditation]]", "[[EIF-002-isaqb-ldap-directory]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[FR-028-tell-a-provider-when-its-accredited-curricula-change]]", "[[ISS-046-how-does-atrium-check-that-a-training-date-is-accredited]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: null
---

# Who enters a provider's accredited CPSA trainings?

**What's unresolved.** iSAQB sets the accredited CPSA trainings of a provider profile after [[DT-013-accreditation|accreditation]]. No requirement says who enters them in atrium, or how.

**Affects.** [[FR-012-edit-the-own-provider-profile|FR-012]], [[FR-015-show-the-public-provider-page|FR-015]]

**Context / evidence.** [[SRC-027-provider-profile-pages|SRC-027]] lists them as set by iSAQB after accreditation. In [[SRC-034-provider-and-academic-partner-profile-self-service|SRC-034]], GerritB states that the [[EIF-002-isaqb-ldap-directory|LDAP directory]] records accreditations per trainer, not per provider ([GitHub comment](https://github.com/isaqb-org/atrium/issues/21)). GitHub: [isaqb-org/atrium issue](https://github.com/isaqb-org/atrium/issues/29).

**Options.**
1. The [[STK-008-operator|operator]] enters them by hand. Needs no new interface.
2. Another iSAQB role enters them, for example the [[STK-007-editorial-team|editorial team]].
3. atrium takes them over from a system that already records accreditations. LDAP has them per trainer only: either a provider's accreditations are derived from its trainers, or LDAP gets them per provider.

**Resolution.** —
