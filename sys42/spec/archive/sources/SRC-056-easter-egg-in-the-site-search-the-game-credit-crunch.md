---
id: SRC-056
type: source
title: "Easter egg in the site search: the game \"Credit Crunch\""
status: captured
created: 2026-12-31
updated: 2026-12-31
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/site-search/easter-egg-credit-crunch.md"
captured: 2026-12-31
sha256: cd0417c32b83b0b33d53f3c3fde20aa0a698357485734848721292677498f022
captured-pages: ["[[FR-059-find-a-small-game-in-the-search]]", "[[FR-004-rank-and-group-results]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[DT-052-credit-point]]", "[[DT-009-advanced-level]]", "[[DT-011-advanced-level-module]]", "[[DT-015-certificate-of-attendance]]", "[[DT-032-module-page]]", "[[ISS-006-credit-point-has-no-domain-term]]"]
---

# Easter egg in the site search: the game "Credit Crunch"

Design note for a small game behind three search terms, with a screenshot (`easter-egg-credit-crunch.png` next to the note).

## Closing round
1. Which goal does the game serve? → None. The field `goal` of FR-059 stays empty: the game is there for fun.
2. Shall "credit point" become a domain term, and does that close ISS-006? → Yes to both, with the definition proposed there, and with the fact that credit points do not expire.
3. What happens with "reduce motion" switched on, when another note in the inbox asks that nothing moves on any page? → The game stays playable, without wobbling, biting or blinking. The strict rule is meant for things that move on their own.

## Decisions in the opening round
- The game belongs to the first production release with priority Could. The release does not wait for it.
- The game also works on touch devices, so its section appears there too. This replaces the proposal in the note to hide it.
- Touch control: a swipe moves and starts, a tap pauses or continues. The text below the maze explains this on touch devices. The boss key stays keyboard-only, and "Close" is always visible.
