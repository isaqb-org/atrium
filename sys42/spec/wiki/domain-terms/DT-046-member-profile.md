---
id: DT-046
type: domain-term
title: member profile
status: draft
created: 2026-12-24
updated: 2026-12-24
sources: ["[[SRC-044-members-page]]"]
related: ["[[DT-004-member]]", "[[STK-003-member]]", "[[FR-041-members-page-and-member-self-service]]", "[[FR-042-show-the-public-members-page]]", "[[FR-044-edit-the-own-member-profile]]", "[[DT-030-provider-page]]", "[[EIF-002-isaqb-ldap-directory]]"]
tags: [domain-term, organisation]
aliases: ["member entry"]
translations: {de: "Mitgliederprofil"}
bounded-context: iSAQB
agreed: false
stereotype:
---

# member profile

**Definition.** What [[DT-027-atrium|atrium]] holds about one person who is a [[DT-004-member|member]]. Its public part is the member's entry on the members page ([[FR-042-show-the-public-members-page|FR-042]]).

**In context.** iSAQB and the member each maintain a part of it ([[SRC-044-members-page#Decisions in the opening round|SRC-044]]):

| Field | Maintained by | Public by default |
|---|---|---|
| Name | iSAQB, in the [[EIF-002-isaqb-ldap-directory|LDAP directory]] | yes |
| Roles in iSAQB bodies | iSAQB, in LDAP | yes |
| Member status, such as active, passive or honorary | iSAQB, in LDAP | only "honorary" |
| Trainings the member is accredited for as [[DT-017-trainer|trainer]] | iSAQB, in LDAP | no, the member agrees first |
| Photo | member | no, the member adds or confirms it |
| Company, city, short text, website, social media links | member | no, the member adds them |

**Distinguish from.** [[DT-030-provider-page|Provider page]]: shows a training provider, an organisation. A supporting member is a company and appears with its logo instead ([[FR-046-show-the-supporting-members|FR-046]]).
