# Easter egg in the site search: the game "Credit Crunch"

Status: design, 2026-12-31. Written by Claude on request of Gernot Starke, after a playable prototype that he judged "about right" in difficulty.

![The game: maze, score, four opponents, mission and keys](easter-egg-credit-crunch.png)

## Why

A small surprise for curious visitors. It plays with a real rule: the CPSA-A exam needs 70 credit points, at least 10 in each of the three areas of competence.

## Story

As a curious visitor I want to find a small game behind an odd search term, so that I have a moment of fun with iSAQB's own subject.

## How it starts

- The search terms `42`, `41+1` and `easter-egg` add a section "Easter egg" to the search results, in the list below the field and on the results page.
- The section has a coloured shade and an egg with the iSAQB chevron. It stands above the normal results, which stay: `42` still finds arc42.
- Only the whole term counts. Upper case, spaces and hyphens make no difference.
- Selecting the entry, by mouse or keyboard, opens the game as a popup on the same page.

## The game

- The character is a simplified iSAQB chevron. Its two arms are jaws that bite the points.
- The maze holds 40 points of value 1 and 6 of value 5, together 70: 23 technological, 23 methodical, 24 communicative. Each area has its own colour and its own shape.
- All 70 points win. The player has three attempts and keeps the points after a catch.
- "Refactoring", once in each corner, lets the player chase the opponents for a few seconds. A caught opponent goes home and starts small and slow again.

| Opponent | Behaviour |
|---|---|
| Deadline | takes the shortest path to the player |
| Technical Debt | gets faster the longer the game lasts |
| Scope Creep | grows until it blocks a corridor |
| Big Ball of Mud | leaves mud that halves the player's speed |

## Keys

| Key | Effect |
|---|---|
| Arrow keys or H, J, K, L | move |
| P | pause |
| B (boss key) | shows a short table of Foundation Level learning goals instead of the game, and back |
| Esc | closes the game immediately, also from the boss key's table |

The mission, the keys and the opponents are explained below the maze.

## Constraints

- The score is shown but not recorded. Nothing is stored or sent.
- A page loads the game only when somebody asks for it.
- All texts in English and German. The learning goals are quoted from the CPSA-F curriculum 2025.1.
- With "reduce motion" switched on, the figures move without wobbling, biting or blinking.
- Name and look are our own, nothing is borrowed from Pac-Man.

## Not included

High scores, sound, further levels, touch control. On devices without mouse or trackpad the section does not appear, because the game needs a keyboard (proposal).

## Approaches considered

- **Popup on the page (chosen):** keeps the visitor's place, and Esc leads straight back.
- New tab: browsers may block it, and Esc cannot reliably close it.
- Starting at once when the term is typed: startles people who really search for "42".
- Opponents as examiners: makes iSAQB the villain. As conflicting quality goals: harder to grasp.

## Acceptance criteria

- **Given** the English or German site **when** I search for `42`, `41+1` or `easter-egg` **then** the section "Easter egg" is the first one.
- **Given** any other search, such as `arc42` **then** the section does not appear.
- **Given** the section **when** I select its entry **then** the game opens and waits for the first direction key.
- **Given** a running game **when** I press B **then** only the learning goals are visible and the game is paused. B again brings it back, still paused.
- **Given** the game or the learning goals **when** I press Esc **then** the popup closes at once.
- **Given** a full maze **then** it holds 70 credit points, at least 10 per area, and every one can be reached.
- **Given** a catch **then** I lose one attempt and no points. The third catch ends the game.
