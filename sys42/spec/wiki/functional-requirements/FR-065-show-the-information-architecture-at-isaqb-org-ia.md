---
id: FR-065
type: functional-requirement
title: Show the information architecture at isaqb.org/ia
status: draft
created: 2026-12-31
updated: 2027-01-01
sources: ["[[SRC-064-information-architecture-of-isaqb-org]]", "[[SRC-076-information-architecture-of-isaqb-org-version-1-1]]"]
related: ["[[DR-014-keep-the-information-architecture-s-master-in-the-site-repos]]", "[[CC-001-information-architecture]]", "[[FR-035-show-the-current-brand-guide-at-isaqb-org-brand]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[DT-039-site-repository]]"]
tags: [functional-requirement, information-architecture]
stereotype: agile
level: story
parent: []
building-blocks: []
priority: Should
lane: display
order:
goal: ["[[GOAL-007-openness-of-code-and-architecture]]"]
delivery:
delivery-checked:
---

# Show the information architecture at isaqb.org/ia

## Story

As a [[DT-033-content-contributor|content contributor]] I want **the current information architecture at one short address, isaqb.org/ia**, so that **I know where new content belongs and what to call it**.

**Acceptance criteria.** > follows [[acceptance-criteria]]

- **Given** the address isaqb.org/ia or isaqb.org/information-architecture **when** anybody opens it **then** it redirects to /en/information-architecture/ ([[DR-004-give-every-language-its-own-address-prefix-including-english|DR-004]]), which shows the page without a login.
- **Given** the page "About us" in any language **then** it links to the information architecture and to the brand guide ([[FR-035-show-the-current-brand-guide-at-isaqb-org-brand|FR-035]]).
- **Given** a visitor from any language version of the site **then** they get the page in English, its only language.
- **Given** the page **then** it shows its version and date, and lists what changed in each version. The site map names the same version ([[SRC-076-information-architecture-of-isaqb-org-version-1-1#Decisions in the opening round|SRC-076]]).
- **Given** a rule on the page that the site does not follow yet **then** the page says that it is not built yet.

## Hierarchy

- **Parent:** none.
- **Children:** none.

> [!note] Open points
> None.
