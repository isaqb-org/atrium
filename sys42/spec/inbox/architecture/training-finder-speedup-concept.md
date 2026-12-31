# Training finder: how filtering stays fast

Status: built, 2026-12-31, in https://forgejo.isaqb.org/atrium/isaqb.org-site/pulls/69 (not merged yet).
Belongs to QR-010: with 1,000 training dates, list and hit count follow a filter change within 300 ms.

## Problem

The finder page holds all training dates as HTML rows. Filtering runs in the
browser: a script hides the rows that do not match. When many rows appear again,
the browser has to lay out and draw all of them, although only a handful fit
on the screen. On a slow device this took longer than 300 ms.

## Solution

The browser skips rows outside the screen until someone scrolls to them. This
is plain CSS, in `src/styles/isaqb27.css` of the site repository:

```css
@supports (overflow-clip-margin: 8px) {
  .month .t-row {
    content-visibility: auto;             /* skip the row while it is off screen */
    contain-intrinsic-size: auto 113px;   /* assumed height until it is drawn; 236px on phones */
    overflow-clip-margin: 8px;            /* room for the focus ring */
  }
}
```

- All rows stay in the page. Links, keyboard use and the list without JavaScript work as before.
- `content-visibility` cuts off whatever sticks out of a row, also the focus ring of a link at its edge. `overflow-clip-margin` prevents that.
- A browser that does not know `overflow-clip-margin` ignores the whole block. The finder works there too, only slower.

## Measured

Chrome, 1,096 dates (the real ones, doubled), time from the filter change to the updated page, slowest of six changes:

| Processor | Before | After |
|---|---|---|
| normal | 81 to 120 ms | 22 ms |
| slowed down four times | 325 to 434 ms | 40 ms |

## Alternatives, not chosen

- Show the list in pages or load more rows while scrolling: more code, and the browser's own search no longer finds every date.
- Filter on a server: the site is static and has none.

## Open

- Safari and Firefox are not measured.
- QR-010 does not say on which device the 300 ms are measured. "Chrome, processor slowed down four times" would be a repeatable choice.
- The measurement was a one-off script. No automated check guards the limit.
- If the design of a row changes, adapt the two assumed heights. Wrong values only make the scroll bar jump a little.
