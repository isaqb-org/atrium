# Changelog

What changed in iSAQB atrium. One entry per user-visible change, newest first.
Day-to-day work on this wiki's content is in the git history. Changes to
the method itself are in the
[Systems42 changelog](https://github.com/systems42-org/systems42/blob/main/sys42/method/CHANGELOG.md).
This wiki's copy of it is [`sys42/method/CHANGELOG.md`](sys42/method/CHANGELOG.md).

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed
- **The public site is at https://isaqb-atrium.netlify.app/, without `/demo/`.**
  It shows only atrium's specification: no demo bar, and no "demo" in the
  footer. Old links to `/demo/` no longer work. Search engines are still asked
  not to list the site. The dashboard release is 0.34.0.
- **The inbox and the archive replace `sys42/spec/raw/`** (metamodel 0.9,
  synced from Systems42 `1a4c968`). Sources that wait to be captured are in
  `sys42/spec/inbox/`, captured originals in `sys42/spec/archive/captured/`,
  source records in `sys42/spec/archive/sources/`. The dashboard release is
  0.29.0, which reads this layout.

### Added
- **iSAQB brand guide 1.0** in `isaqb-brand-guide/`: direction A Warm with
  the chevron, as decided in issue #45, built with `make brand-guide`. It
  records the decisions of 21 December 2026: language switch A, plain menu
  entries, guided overview pages, no module named on the home page, warm
  surfaces (new colour Page). The home page shows two levels, Foundation
  and Advanced: the Expert Level has no training. The guide is a compact
  reference for building the site: no history of the drafts, no token
  listing (it points to the tokens file). Appendix A credits Wolkenhart and
  the iSAQB board for the 2025 design and shows four of its pages, with the
  stock photos blurred. It also builds the tokens file the isaqb.org site imports. The drafts stay in
  `atrium-sandbox/layout/`.
- `site-guides/`: a copy of the site's guide to working with Astro, made with
  `make site-guides`. The README says which repository holds the master of
  each document and how the copies are made.
- A `Makefile` with `make dashboard`, `make down` and `make update`, short for
  the commands of `sys42/dashboard.sh`.
- `CONTRIBUTING.md`: how to propose ideas and ask questions as GitHub
  issues, what happens to them, and how atrium updates the method (moved
  from the README).
- A `question` issue template next to `feature request`.
- `atrium-sandbox/` for material the team still has to discuss, such as
  emails and chat messages, with rules for a public repository.
- Two conventions in `sys42/custom/conventions.md`: GitHub issues are
  captured as sources and mirrored from wiki Issues; agents never capture
  from `atrium-sandbox/`.

### Changed
- Dashboard 0.28.0, with its launcher `sys42/dashboard.sh`: it starts with
  Docker or Podman, without any setting. Links are readable in dark mode.
- The README is about atrium now, not about Systems42: what atrium is, what
  the repository holds, and how input reaches the specification.
  Systems42 gets a short section at the end.
- Synced to the method at
  [Systems42 6993274](https://github.com/systems42-org/systems42/commit/6993274c74b310055bc7e66671744fa4ffb63d2b).
  Metamodel version 0.8 and dashboard 0.26.0 stay, both are the newest.
  New in the method: Capture takes a source from outside the inbox, such as
  a GitHub issue, a pull request, a URL, pasted text or a conversation. It
  shows the raw file in the chat and creates it only after approval,
  committed as `Source: <title>`.
- Moved into the Systems42 `sys42/` layout and synced to the method at
  Systems42 98327af, metamodel version 0.8, with dashboard 0.26.0
  ([atrium#24](https://github.com/isaqb-org/atrium/issues/24)):
  - Everything the method adds sits in `sys42/`: the method in
    `sys42/method/`, the wiki in `sys42/spec/wiki/`, the sources in
    `sys42/spec/raw/`, the index in `sys42/spec/index.md`, and the config
    in `sys42/sys42.yaml` (was `_system/wiki.yaml`).
  - atrium's own rules, brand and About page are in `sys42/custom/` (were
    `custom/`, `brand/` and `docs/atrium-brand/`).
  - The root `AGENTS.md` holds a Systems42 block that points to the schema,
    `sys42/method/AGENTS.md`.
  - Source records carry `status: captured` and `captured-pages:` (were
    `ingested` and `ingested-pages:`). Captured originals are in
    `sys42/spec/raw/captured/` (was `raw/ingested/`).
  - The dashboard starts with `./sys42/dashboard.sh`, and the Obsidian
    vault is the folder `sys42/`. The root `Makefile` is gone.
  - `_system/dashboard.yaml` is gone. No dashboard reads it.
  - On the public site, the images of the About page moved from
    `/demo/about/files/atrium-brand/` to `/demo/about/files/about/`. No
    page address changed.
- Dashboard 0.24.0, the first release for metamodel version 0.7, to which
  [atrium#19](https://github.com/isaqb-org/atrium/pull/19) brought this
  wiki. It shows roadmap entries and resources (req42 sections R5 and R4).
- Synced to the Systems42 method at metamodel version 0.6 and dashboard
  0.23.0 ([meta#140](https://github.com/systems42-org/meta/issues/140)):
  - Page keys are kebab-case: `short-title` on goals, `context-role` on
    stakeholders.
  - The vision's `tile_claim` is gone. Its text was "One clear way in to
    certification, the training market and the association's work".
  - The metamodel names framework sections instead of blocks, and derives
    what followed from other keys.
- Synced to the Systems42 method at meta 442355f, metamodel version 0.5
  (types and stereotypes), and dashboard 0.22.0
  ([meta#77](https://github.com/systems42-org/meta/issues/77)):
  - Functional requirements carry `stereotype:` instead of `notation:`.
    Goals and domain terms have stereotype pages too.
  - New pages come from `_system/scripts/new-page.py`, which assembles
    them from `_system/templates/`. `_templates/` is gone.
  - Empty fields outside a page's type and stereotype are removed.
  - Own stereotypes and templates go in `custom/stereotypes/` and
    `custom/templates/`, which a sync never overwrites.
- Synced to the Systems42 method at meta f0b91ac, metamodel version 0.4, and
  dashboard 0.21.0 (was 0.14.3)
  ([atrium#6](https://github.com/isaqb-org/atrium/issues/6)):
  - Quality requirements name Q42 dimensions instead of an ISO 25010
    attribute: QR-001 is efficient, QR-002 usable.
  - `german:` on domain terms and stakeholders becomes
    `translations: {de: …}`. The dashboard shows it under the title and
    finds a page by it.
  - Activity models are replaced by diagrams (`wiki/diagrams/`, PlantUML or
    Mermaid). atrium had none.
  - No operations log: `_system/log.md` is gone, each run is one commit.
  - atrium's own rules for agents (everything in English, the public site's
    exception from DR-001) move from `AGENTS.md` to
    `custom/conventions.md`, which a sync never overwrites.
  - The writing guide is the method's. German labels in the metamodel and
    the German req42 framework in `docs/` come back with the method until
    meta#65 removes them.
