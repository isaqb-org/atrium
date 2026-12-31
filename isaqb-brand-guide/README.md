# iSAQB brand guide

The brand and web design guide of iSAQB for the relaunch of isaqb.org, version 1.3 of
29 December 2026: direction A Warm with the chevron of the logo, as the product owners decided
in [issue #45](https://github.com/isaqb-org/atrium/issues/45).
It also records the choices decided on 21 December 2026: language switch A, plain menu entries,
guided overview pages, no module named on the home page, and warm surfaces.

**Read it:** [`dist/isaqb-brand-guide-1.3.html`](dist/isaqb-brand-guide-1.3.html) (one file, fonts included)
or [`dist/isaqb-brand-guide-1.3.pdf`](dist/isaqb-brand-guide-1.3.pdf).
Chapter 14 lists the questions this version still leaves open.

This folder is the master until the guide moves to the site repository
([DR-009](../sys42/spec/wiki/decisions/DR-009-keep-the-brand-guide-s-master-in-the-site-repository.md)). From then on, https://www.isaqb.org/brand
shows the current version once the new site is live. The drafts 0.1 to 0.5 stay in [`atrium-sandbox/layout/`](../atrium-sandbox/layout/).

| File | What |
|---|---|
| `template.html` | The text and the styles of the guide |
| `build.py` | Palettes, type scale and tokens; builds `dist/` from the template |
| `assets/` | Logo, CPSA marks and the typefaces (SIL Open Font License); in `assets/wolkenhart/` four first screens of the 2025 Wolkenhart design, for appendix A |
| `dist/isaqb-brand-guide-1.3.html`, `.pdf` | The guide |
| `dist/isaqb-brand-tokens-1.3.css` | The tokens of chapter 13 as CSS custom properties, for the site |

## Change it

```sh
make brand-guide          # from the repository root: python3 isaqb-brand-guide/build.py --pdf
```

The PDF needs Google Chrome. A new release gets a new `VERSION` and `DATE` in `build.py`, an
entry in the list of versions below and in appendix B of `template.html`, and a new pair of files in `dist/`; delete the files of the version before.

## Versions

- **1.3, 29 December 2026.** Article teasers and article pages show no reading time (chapter 07).
  The guide gets appendix B, the list of changes. The tokens are unchanged.
- **1.2, 28 December 2026.** The glossary graph is the second thing that moves on its own: it arranges itself for about
  two seconds and then stands still (chapter 09). The page of the full graph shows the header bar only (chapter 08)
  ([FR-052](../sys42/spec/wiki/functional-requirements/FR-052-explore-the-glossary-as-a-graph.md)). The tokens are unchanged.
- **1.1, 23 December 2026.** "Log in" is the last line of the More panel and of the menu, and the last link of the
  legal pages in the footer ([FR-032](../sys42/spec/wiki/functional-requirements/FR-032-log-in-from-every-page.md)). The tokens are unchanged.
- **1.0, 21 December 2026.** First release.

## Copy to the site

The isaqb.org site repository holds a copy of the release: the guide in `docs/brand-guide/`, the
tokens in `src/styles/isaqb-brand-tokens.css`. Nobody edits the copies. After a release, in the
site repository, with atrium checked out next to it:

```sh
make brand-guide BRAND=1.3
```

then commit there. The site README says the same.
