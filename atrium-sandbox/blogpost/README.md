# Blog post: the layout decision

Draft of a blog post that tells how the 2027 isaqb.org got its layout: from today's
WordPress site, over the seven directions of round 1 and the choice of A (Warm), to wave
or chevron in round 2, the verdict for the chevron and brand guide 1.0 (21 December 2026).
An appendix quotes Per Starke's review of round 1 (`../layout/Feedback Per - iSAQB - 2026-12-09.pdf`),
translated from German.

| Path | What |
|---|---|
| [`layout-decision.md`](layout-decision.md) | The post (draft, English) |
| `images/` | Side-by-side comparisons used in the post, the logo for the geometry diagram, and two 2025 Wolkenhart pages (from `isaqb-brand-guide/assets/wolkenhart/`, stock photos blurred there) |
| `specimens/` | Seven specimens cut from brand guide 1.0 (`isaqb-brand-guide/dist/isaqb-brand-guide-1.0.html`) |
| `diagrams/` | `decision-path` and `chevron-geometry`, as SVG (source) and PNG (2x, for the post) |
| `screenshots/` | Raw screenshots the comparisons are built from |
| `tools/` | The scripts that took the screenshots and built the comparisons |

## How the screenshots were made

Taken on 21 December 2026 with headless Chrome: desktop at 1440 × 900, phone at
390 × 844 with device pixel ratio 2. Sources: www.isaqb.org, the round 1 preview
and the round 2 comparison site. The proposal switcher bar, cookie notices and the
hosting badge are hidden.

The post names no training provider. Where provider names or logos show in a
screenshot (the timetable of direction D, the next-trainings list and the logo
marquee on the full home pages), they are blurred.

## Rebuild

Node 22 or later and Google Chrome. In a scratch folder: `npm i puppeteer-core@23`,
copy `tools/*` there together with `montserrat.woff2` from
`../layout/brand-guide-v5/assets/fonts/` (not on main yet), then

```sh
node shoot.mjs jobs.json <blogpost>/screenshots      # screenshots (re-apply the blurs afterwards)
node compose.mjs <blogpost>/screenshots <blogpost>/images
node svg2png.mjs <blogpost>/diagrams/*.svg
node specimens.mjs <atrium>/isaqb-brand-guide/dist/isaqb-brand-guide-1.0.html <blogpost>/specimens
```

`specimens.mjs` writes PNG; the post uses them as JPEG (quality 85), and `specimen-shape` is
cropped to its lower part (`-crop 1512x900+0+640`).

Blurs, applied with ImageMagick `magick <file> -region <geometry> -blur <radius> <file>`:

| File | Region | Blur |
|---|---|---|
| `r1-d-timetable.jpg` | `190x560+1060+410` | `0x5` |
| `wave-home-full.jpg` | `360x440+780+2250` | `0x7` |
| `chevron-home-full.jpg` | `360x450+780+2300` | `0x7` |
| `today-home-full.jpg` | `1300x340+60+2360` | `0x9`, then `0x18` |

`today-footer.jpg` is the bottom 620 px of `today-home-full.jpg`.
