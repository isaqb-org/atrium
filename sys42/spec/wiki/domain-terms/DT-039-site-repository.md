---
id: DT-039
type: domain-term
title: site repository
status: draft
created: 2026-12-15
updated: 2026-12-15
sources: ["[[SRC-025-site-repository-on-forgejo]]"]
related: ["[[DT-027-atrium]]", "[[DT-033-content-contributor]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]"]
tags: [domain-term, atrium]
aliases: ["content repository"]
translations: {}
bounded-context: atrium
agreed: false
stereotype:
---

# site repository

**Definition.** The Git repository the isaqb.org site is built from: its Astro templates, its layout, the assets it needs and its content files.

**In context.** It lives at `ssh://git@forgejo.isaqb.org/gstarke/isaqb.org-site.git`, on iSAQB's own Forgejo ([[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]]). The site is built with Astro ([[DR-002-build-the-isaqb-org-site-with-astro|DR-002]]). [[DT-033-content-contributor|Content contributors]] maintain the content files in it. Anyone with an account on forgejo.isaqb.org can read it; it is not public. It currently sits under a personal account and moves to an iSAQB organization account before launch.

**Distinguish from.** The atrium wiki repository: holds atrium's requirements and decisions, is public, and is kept apart from the site repository so that each has its own history, reviews and access rights. "Content repository" is a former name: the repository holds more than content.
