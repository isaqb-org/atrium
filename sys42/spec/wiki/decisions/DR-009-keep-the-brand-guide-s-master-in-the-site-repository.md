---
id: DR-009
type: decision-record
title: Keep the brand guide's master in the site repository
status: draft
created: 2026-12-23
updated: 2026-12-23
sources: ["[[SRC-038-the-brand-guide-at-isaqb-org-brand]]"]
related: ["[[FR-032-show-the-current-brand-guide-at-isaqb-org-brand]]", "[[DT-039-site-repository]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[GOAL-007-openness-of-code-and-architecture]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-23
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[FR-032-show-the-current-brand-guide-at-isaqb-org-brand]]", "[[GOAL-008-low-cost-of-ownership]]"]
amends: []
superseded-by: []
---

# Keep the brand guide's master in the site repository

> follows [[MADR]]

## Context and Problem Statement

isaqb.org/brand must always show the current brand guide ([[FR-032-show-the-current-brand-guide-at-isaqb-org-brand|FR-032]]). With the master in the atrium repository, someone has to copy each release to the [[DT-039-site-repository|site repository]] by hand. A forgotten copy leaves an old version online, and nobody notices. Where should the master be?

## Considered Options

1. Master in the site repository
2. Master in atrium, with a daily job in the site repository that opens a pull request for a newer release
3. Master in atrium, copied by hand

## Decision Outcome

Chosen option: **1, master in the site repository**, because it leaves no copy that can be forgotten. The guide's text, its build script, its assets, the built guide and the tokens file all live there. atrium links to the guide and holds no copy.

### Consequences

- Good: merging a new version and publishing the site is all it takes to update isaqb.org/brand.
- Good: the guide, its tokens and the layout that uses them change together in one pull request.
- Bad: the guide's source is no longer public, because only people with an account on forgejo.isaqb.org can read the site repository ([[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]]). The guide itself is public at isaqb.org/brand.
- Bad: until the new site is live, the public has no address for the guide once atrium's folder is removed.

## Pros and Cons of the Options

- Option 2 keeps the source public, but isaqb.org/brand is out of date until someone merges, and the job needs maintenance.
- Option 3 costs nothing to build, but does not guarantee the current version.

## More Information

- atrium's folder `isaqb-brand-guide/` stays the master until the move to the site repository is done.
