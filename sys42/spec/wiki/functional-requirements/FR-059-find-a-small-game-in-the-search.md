---
id: FR-059
type: functional-requirement
title: Find a small game in the search
status: draft
created: 2026-12-31
updated: 2026-12-31
sources: ["[[SRC-056-easter-egg-in-the-site-search-the-game-credit-crunch]]"]
related: ["[[DT-036-site-search]]", "[[DT-008-foundation-level]]", "[[DT-009-advanced-level]]", "[[DT-012-curriculum]]", "[[DT-052-credit-point]]", "[[FR-002-show-results-while-typing]]", "[[FR-003-show-all-results-on-a-results-page]]", "[[FR-004-rank-and-group-results]]", "[[FR-008-operate-the-search-by-keyboard]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
tags: [functional-requirement, site-search]
stereotype: agile
level: story
parent: ["[[FR-001-site-search]]"]
building-blocks: []
priority: Could
lane: backbone
order:
goal: []
delivery:
delivery-checked:
---

# Find a small game in the search

## Story

As a **visitor** I want **to find a small game behind an odd search term**, so that **I have a moment of fun with iSAQB's own subject**.

The game "Credit Crunch" plays with the rule for the [[DT-009-advanced-level|Advanced Level]] exam: 70 [[DT-052-credit-point|credit points]], at least 10 in each of the three competence areas. A chevron, as in the iSAQB logo, collects them in a maze while four opponents chase it.

![Credit Crunch: maze, score, opponents, mission and keys](https://raw.githubusercontent.com/isaqb-org/atrium/main/sys42/spec/archive/captured/site-search/easter-egg-credit-crunch.png)

| Opponent | Behaviour |
|---|---|
| Deadline | takes the shortest path to the player |
| Technical Debt | gets faster the longer the game lasts |
| Scope Creep | grows until it blocks a corridor |
| Big Ball of Mud | leaves mud that halves the player's speed |

**Acceptance criteria.** > follows [[acceptance-criteria]]

*In the search*

- **Given** I search for `42`, `41+1` or `easter-egg` **then** the first section in the popup and on the results page is "Easter egg", with a coloured shade and an egg symbol. The normal results follow below it. Upper case, spaces and hyphens make no difference.
- **Given** any other query, such as "arc42" **then** the section does not appear.
- **Given** the section **when** I select its entry **then** the game opens as a popup on the same page and waits for my first move.
- **Given** nobody starts the game **then** the page does not load it.

*In the game*

- **Given** a new game **then** the maze holds 40 points of value 1 and 6 of value 5, together 70, at least 10 per competence area. Each area has its own colour and shape, and every point can be reached.
- **Given** I have collected all 70 **then** I win.
- **Given** an opponent catches me **then** I lose one of three attempts and no points. The third catch ends the game.
- **Given** I collect one of the four "Refactoring" symbols **then** I can chase the opponents for a few seconds. An opponent I catch starts again, small and slow.
- **Given** a game ends **then** I see my score, and nothing is stored or sent.

*Controls*

- **Given** a keyboard **then** the arrow keys or H, J, K, L move, P pauses, B is the boss key and Esc closes the popup at once.
- **Given** I press B **then** the game pauses and I see only a short table of [[DT-008-foundation-level|Foundation Level]] learning goals, quoted from the [[DT-012-curriculum|curriculum]]. B brings the paused game back.
- **Given** a touch device **then** a swipe moves, a tap pauses or continues, and a visible "Close" ends the game. There is no boss key ([[SRC-056-easter-egg-in-the-site-search-the-game-credit-crunch#Decisions in the opening round|SRC-056]]).
- **Given** the popup **then** a short text below the maze explains the mission, the opponents and the controls of my device, in the language of the site.
- **Given** "reduce motion" is switched on in my system **then** the game stays playable: the figures move, but without wobbling, biting or blinking. The visitor starts, pauses and closes this motion ([[SRC-056-easter-egg-in-the-site-search-the-game-credit-crunch#Closing round|SRC-056, Q3]]).

**Not included.** High scores, sound and further levels.

## Hierarchy

- **Parent:** see `parent:`.
- **Children:** none.

> [!note] Open points
> None.
