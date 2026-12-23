# Layout, round 2

Where it came from: layout round 1 (branch `select-layout`, issues
[atrium#12](https://github.com/isaqb-org/atrium/issues/12) and
[atrium#18](https://github.com/isaqb-org/atrium/issues/18)) compared seven
directions; reviewers clearly preferred A, Warm. Round 2, built from
2026-12-15, keeps A in its two versions, wave and chevron, and adds a
reviewer's written feedback of 2026-12-09 (paraphrased in the dashboard,
items F01 to F18).

| Folder | What |
|---|---|
| [`brand-guide-v4/`](brand-guide-v4/) | Brand guide draft 0.4: `build.py` and `template.html` build it, `dist/` holds the HTML and PDF of both versions. Chapter 14 lists its open questions, chapter 15 the changes since draft 0.3. |
| [`brand-guide-v5/`](brand-guide-v5/) | Brand guide draft 0.5 of 17 December 2026, built the same way. It adds what the prototype needed: headings in menus, filters without dead ends, partner cards, FAQ, numbered steps and the credit point planner. Its open questions are those of 0.4. |
| [`proposals/`](proposals/) | The clickable proposals and their dashboard, an Astro site on a snapshot of today's isaqb.org. How to run it: [`proposals/README.md`](proposals/README.md). |

## Update of 17 December 2026

- New or rebuilt pages: Partners, FAQ, and "Your way to the certificate" with a credit point planner.
- Headings in the menu no longer look like links. The Partners menu leads to both lists.
- Gone: the Literature page. Six European languages remain. Brand guide 0.5 follows both.
- The academic partner list no longer features four universities (GOAL-009).
- The dashboard recommends a value for each choice. `make zip` packs the site for Netlify.

## What the team should discuss

Each choice can be switched on every page of the proposals ("Options" in
the dark bar at the bottom); the dashboard shows the values side by side.

1. **Wave or chevron**, the signature of A.
2. **Language switch** for more languages (ES, FR, IT, NL): a list
   behind the globe (recommended), DE/EN plus a globe, all languages in the
   More panel, or only in the footer with a suggestion band. Guide 0.5,
   chapter 11.
3. **Menu entries:** drop-downs, or plain links to the overview pages
   (feedback F14, F15).
4. **Overview pages:** their existing text without the repeated links, or a
   guided text with an introduction and one "Go here if…" line per entry
   (F16, F17). The guided text is a draft: someone at iSAQB has to check
   it.
5. **Advanced Level modules on the home page:** all 22 as tiles, all 22 as
   a compact A-to-Z list, or none named and counted by area of competence
   (F11). Showing only a few was left out: it would favour those modules and
   the providers who teach them.
6. **Surfaces:** white and cool grey, or a warm off-white (F07).
7. **Header width in German:** the labels need about 1,050 px, more than the
   921 px where the full header starts. Guide 0.5, chapter 14.
