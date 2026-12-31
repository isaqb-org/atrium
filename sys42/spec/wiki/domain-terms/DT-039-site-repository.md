---
id: DT-039
type: domain-term
title: site repository
status: draft
created: 2026-12-15
updated: 2026-12-31
sources: ["[[SRC-025-site-repository-on-forgejo]]", "[[SRC-033-content-on-forgejo]]", "[[SRC-035-context-systems]]", "[[SRC-039-the-brand-guide-at-isaqb-org-brand]]", "[[SRC-064-information-architecture-of-isaqb-org]]"]
related: ["[[DT-027-atrium]]", "[[DT-033-content-contributor]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[EIF-007-forgejo]]", "[[DR-009-keep-the-brand-guide-s-master-in-the-site-repository]]", "[[FR-035-show-the-current-brand-guide-at-isaqb-org-brand]]", "[[DR-014-keep-the-information-architecture-s-master-in-the-site-repos]]"]
tags: [domain-term, atrium]
aliases: ["content repository"]
translations: {}
bounded-context: atrium
agreed: false
stereotype:
---

# site repository

**Definition.** The Git repository the isaqb.org site is built from: its Astro templates, its layout, the assets it needs and its content files.

**In context.** It lives at https://forgejo.isaqb.org/atrium/isaqb.org-site, in the `atrium` organization on iSAQB's own Forgejo ([[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]]). The site is built with Astro ([[DR-002-build-the-isaqb-org-site-with-astro|DR-002]]). [[DT-033-content-contributor|Content contributors]] maintain the content files in it. It is also the home of the brand guide ([[DR-009-keep-the-brand-guide-s-master-in-the-site-repository|DR-009]]) and of the information architecture ([[DR-014-keep-the-information-architecture-s-master-in-the-site-repos|DR-014]]). Anyone with an account on forgejo.isaqb.org can read it; it is not public.

**Distinguish from.** The atrium wiki repository: holds atrium's requirements and decisions, is public, and is kept apart from the site repository so that each has its own history, reviews and access rights. "Content repository" is a former name: the repository holds more than content.
