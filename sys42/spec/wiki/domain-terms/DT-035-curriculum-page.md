---
id: DT-035
type: domain-term
title: "curriculum page"
status: draft
created: 2026-11-25
updated: 2026-12-31
sources: ["[[SRC-019-curriculum-pages]]", "[[SRC-031-curriculum-downloads]]", "[[SRC-064-information-architecture-of-isaqb-org]]"]
related: ["[[DT-012-curriculum]]", "[[DT-032-module-page]]", "[[DT-034-content-tag]]", "[[FR-009-offer-a-page-per-curriculum-version]]", "[[FR-001-site-search]]", "[[EIF-001-public-isaqb-org]]", "[[DT-042-curriculum-repository]]"]
tags: ["domain-term", "atrium"]
aliases: []
translations: {de: "Lehrplanseite"}
bounded-context: atrium
agreed: false
stereotype:
---

# curriculum page

**Definition.** The public [[DT-027-atrium|atrium]] page for exactly one version of a [[DT-012-curriculum|curriculum]]: title, version, release date, languages, download, and what changed since the previous version.

**In context.** Only the upcoming (if announced), the current and the previous version have a page. The previous version's page says it is superseded and links to the current one; trainers use both to update their material. Older versions are downloads in the version history on the current page. Links to its [[DT-032-module-page|module page]]. Main [[DT-034-content-tag|content tag]]: "Module". atrium takes version, release date, languages and download links from the [[DT-042-curriculum-repository|curriculum repository]], and the download is the file on [[EIF-001-public-isaqb-org|public.isaqb.org]]. The [[STK-007-editorial-team|editorial team]] writes what changed.

**Distinguish from.** [[DT-032-module-page|Module page]]: independent of a curriculum version, links to the latest and upcoming curriculum page. [[DT-012-curriculum|Curriculum]]: the document itself, offered on this page as a download.
