---
id: DR-002
type: decision-record
title: Build the isaqb.org site with Astro
status: draft
created: 2026-12-15
updated: 2026-12-31
sources: ["[[SRC-025-site-repository-on-forgejo]]", "[[SRC-061-open-source-only]]"]
related: ["[[DT-039-site-repository]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[STK-012-product-owner]]", "[[CON-007-atrium-is-made-of-open-source-software-only]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-15
decision-makers: ["product owner"]
consulted: ["current CTO"]
informed: []
drivers: ["[[GOAL-008-low-cost-of-ownership]]", "[[GOAL-007-openness-of-code-and-architecture]]"]
amends: []
superseded-by: []
---

# Build the isaqb.org site with Astro

> follows [[MADR]]

## Context and Problem Statement

The isaqb.org site is built by a static site generator from the [[DT-039-site-repository|site repository]], which holds its templates, layout, assets and content files. Which generator?

## Decision Drivers

- Know-how: some of atrium's stakeholders already know Astro.
- AI agents work on the site, so the generator should be easy for them to work with.
- Low cost of running and maintaining the site ([[GOAL-008-low-cost-of-ownership|GOAL-008]]) and open-source tools only ([[GOAL-007-openness-of-code-and-architecture|GOAL-007]]).

## Considered Options

1. Astro
2. Hugo
3. Jekyll

## Decision Outcome

Chosen option: **1, Astro**, because atrium's stakeholders already know it, and AI agents find it easy to work with. Hugo and Jekyll are close to Astro in what they do, but are not used for lack of know-how among atrium's stakeholders.

### Consequences

- Good: the people working on the site can start without learning a new tool.
- Good: AI agents can work on templates and content with little guidance.
- Neutral: Astro is close to Hugo and Jekyll, so a later switch to one of them costs little.

## More Information

- Decided by the [[STK-012-product-owner|product owner]], with the current CTO consulted ([[SRC-025-site-repository-on-forgejo#Closing round|SRC-025, Q2]]).
- A guide to working with Astro in atrium will follow.
