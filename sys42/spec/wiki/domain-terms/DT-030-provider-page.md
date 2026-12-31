---
id: DT-030
type: domain-term
title: "provider page"
status: draft
created: 2026-11-25
updated: 2026-12-31
sources: ["[[SRC-001-domain-terms]]", "[[SRC-022-provider-profile]]", "[[SRC-027-provider-profile-pages]]", "[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-027-atrium]]", "[[DT-016-training-provider]]", "[[DT-020-training-date]]", "[[DT-029-admin-apps]]", "[[DT-006-reviewer]]", "[[DT-028-training-finder]]", "[[ISS-004-provider-profiles-in-atrium-or-diwan]]", "[[STK-001-training-provider]]", "[[DT-034-content-tag]]", "[[FR-010-show-the-partner-logo-marquee]]", "[[DT-037-partner-logo-marquee]]", "[[FR-011-provider-profile-maintenance]]", "[[FR-012-edit-the-own-provider-profile]]", "[[FR-014-manage-provider-accounts]]", "[[FR-015-show-the-public-provider-page]]", "[[DR-006-publish-profile-changes-without-review]]", "[[FR-053-find-an-accredited-training]]", "[[DT-053-organisation-profile-app]]"]
tags: ["domain-term", "atrium"]
aliases: ["provider profile"]
translations: {de: "Anbieterseite"}
bounded-context: atrium
agreed: false
stereotype:
---

# provider page

**Definition.** The public [[DT-027-atrium|atrium]] page of an accredited [[DT-016-training-provider|training provider]]: its profile ([[FR-015-show-the-public-provider-page|FR-015]]) plus its upcoming [[DT-020-training-date|training dates]].

**In context.** Every provider page states visibly that it is not the provider's official website, and links to it. All provider pages have the same structure. Profile data appears without review ([[DR-006-publish-profile-changes-without-review|DR-006]], [[FR-011-provider-profile-maintenance|FR-011]]). A hidden profile has no provider page.

**Distinguish from.** [[DT-053-organisation-profile-app|Organisation profile app]]: not public, where the provider maintains its profile. The provider's own website: outside atrium, with its booking pages.
