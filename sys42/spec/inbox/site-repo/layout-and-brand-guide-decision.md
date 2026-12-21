# Layout of the new isaqb.org and the iSAQB brand guide 1.0

> Source: a note written by Claude on 21 December 2026 from the discussion with the
> atrium product owners, approved by them. Closes
> [issue #45](https://github.com/isaqb-org/atrium/issues/45).

Decided by the atrium product owners on 21 December 2026.

## Layout

After three review rounds (seven directions in brand guide draft 0.3, direction
A Warm in two versions in drafts 0.4 and 0.5, then the clickable comparison),
the new isaqb.org takes direction **A Warm with the chevron of the logo**
("isaqb27, chevron"). The wave is dropped: every page builder ships one, while
the chevron belongs to iSAQB alone. iSAQB owns the trademarks, and its product
owners made this choice, so no further consent is needed.

The open choices of the comparison are decided as follows:

- **Language switch:** one button with a globe and the current code in the
  header, which opens one list of all languages. The footer bar starts with the
  row of all live languages.
- **Menu entries:** Certifications, Trainings and Partners are plain links to
  their overview pages, without drop-downs. More is the only entry that opens a
  panel.
- **Overview pages:** guided. An introduction, a few facts, and one line per
  entry saying when to go there, with no repeated links. The text is a draft
  until iSAQB has checked it.
- **Modules on the home page:** none is named. The home page shows the three
  areas of competence with their number of modules, so no module or provider
  is favoured.
- **Surfaces:** warm off-white page (Page #FBF8F3), warm sand for alternating
  sections (Mist #F4EEE5). Cards, header and fields stay white.

The options bar and the comparison of the prototype served the decision only.
They are not part of the productive site.

Still open: the other questions in chapter 14 of the brand guide.

## Brand guide 1.0

These decisions make up the iSAQB brand guide 1.0 of 21 December 2026. Its
master is in atrium, in `isaqb-brand-guide/`. The build also writes the tokens
file, the guide's values as CSS custom properties.

## Where each document's master lives

Each document has one master. The other repository holds a copy that nobody
edits:

- The brand guide and its tokens: the master is in atrium. The site repository
  holds a copy in `docs/brand-guide/` and `src/styles/isaqb-brand-tokens.css`,
  made with `make brand-guide`. The site takes every brand value from the
  tokens file.
- The guide to working with Astro: the master is in the site repository,
  `docs/working-with-astro.md`, because it changes with the code. Atrium holds
  a copy in `site-guides/`, made with `make site-guides`.

The rule is that the master lives where the document changes. Each copy names
the commit it came from.

## Decided while finishing the brand guide

- **Two levels on the home page:** the home page shows Foundation and
  Advanced, the two levels with trainings, as the steps of the level path. The
  Expert Level has no training, so it has no step, card or button on the home
  page. Its page is reached from the overview of the certifications.
- **Partner cards without logos:** the partner cards on the Partners page show
  no logos. A few logos on a card would feature those partners over all
  others, against the fairness goal. Still open: how the cards show who the
  partners are instead.
- **Credit for the 2025 design:** the brand guide credits Benjamin Wolf,
  Wolkenhart and the iSAQB board for the 2025 design it builds on, in its
  appendix A "Wolkenhart and iSAQB-Board 2025 Design". The stock photos in its
  screenshots are blurred, because their licence may not cover the guide.
