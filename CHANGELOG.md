# Changelog

What changed in iSAQB atrium. One entry per user-visible change, newest first.
Day-to-day work on this wiki's content is in the git history. Changes to
the method itself are in the
[Systems42 changelog](https://github.com/systems42-org/meta/blob/main/CHANGELOG.md).

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed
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
