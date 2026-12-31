---
id: DR-014
type: decision-record
title: Keep the information architecture's master in the site repository
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-064-information-architecture-of-isaqb-org]]"]
related: ["[[CC-001-information-architecture]]", "[[FR-065-show-the-information-architecture-at-isaqb-org-ia]]", "[[DR-009-keep-the-brand-guide-s-master-in-the-site-repository]]", "[[DT-039-site-repository]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-31
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[FR-065-show-the-information-architecture-at-isaqb-org-ia]]", "[[GOAL-008-low-cost-of-ownership]]"]
amends: []
superseded-by: []
---

# Keep the information architecture's master in the site repository

> follows [[MADR]]

## Context and Problem Statement

The information architecture describes audiences, content, site map, navigation, labels, search and addresses of isaqb.org. Most of it changes together with files of the [[DT-039-site-repository|site repository]], such as the menu and the [[DT-047-site-vocabulary|site vocabulary]]. Requirements and decisions are kept in atrium. Where is the master, and how much of it does atrium hold?

## Considered Options

1. Master in the site repository, atrium holds only the lasting rules
2. Master in the site repository, atrium holds the full content too
3. Master in atrium

## Decision Outcome

Chosen option: **1, master in the site repository, only the lasting rules in atrium**, because a second full copy is out of date after every change to the menu. The rules are in [[CC-001-information-architecture|Information architecture]]. If the page and atrium contradict each other, the decision in atrium counts, and the page is corrected.

### Consequences

- Good: the page changes in the same pull request as the menu, label or address it describes.
- Good: the page is public at isaqb.org/ia ([[FR-065-show-the-information-architecture-at-isaqb-org-ia|FR-065]]).
- Bad: nothing is synchronised automatically. A changed rule has to be carried over by hand in either direction. The README of the site repository describes how.

## Pros and Cons of the Options

- Option 2 makes atrium complete, but every site change needs a second edit there.
- Option 3 keeps the text next to the requirements, but away from the files it describes.

## More Information

- The same choice for the brand guide: [[DR-009-keep-the-brand-guide-s-master-in-the-site-repository|DR-009]].
