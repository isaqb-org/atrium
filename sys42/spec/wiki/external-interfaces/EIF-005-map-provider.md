---
id: EIF-005
type: external-interface
title: Map provider
status: draft
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-035-context-systems]]", "[[SRC-059-no-consent-banner-usage-measurement-without-cookies]]"]
related: ["[[CTX-001-atrium-context]]", "[[FR-025-edit-the-own-academic-partner-profile]]", "[[STK-014-academic-partner]]", "[[CON-005-the-public-site-needs-no-consent-banner]]"]
tags: [external-interface]
partner: "A map provider for map tiles and for geocoding addresses, not chosen yet"
tier: support
short-title: "Map provider"
flows: 
  - { data: "Geo-coordinates for a postal address", direction: inbound, format: "open", trigger: "An academic partner's postal address changes", label: "geocoding" }
  - { data: "Map tiles", direction: inbound, format: "open", trigger: "A visitor opens the academic-partner map", label: "map" }
---

# Map provider

**Purpose.** Academic partners want to be shown on a map. atrium computes their geo-coordinates from the postal address ([[FR-025-edit-the-own-academic-partner-profile|FR-025]]) and, in a later release, shows a map.

**Flows.** atrium asks for the coordinates of an address; this is needed with the self-service of academic partners. In a later release, the map shows tiles from the same provider ([[SRC-035-context-systems#Closing round|SRC-035, Q2]]).

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> - The map is planned for a later release; which provider is open.
> - Map tiles loaded from a third party send visitors' IP addresses to it, which may need their consent. A map therefore loads only on a click ([[CON-005-the-public-site-needs-no-consent-banner|CON-005]]).
