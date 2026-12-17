<p align="center">
  <img alt="atrium" src="sys42/custom/about/svg/atrium-lockup-grey.svg" width="420">
</p>

<p align="center"><em>The iSAQB online platform</em></p>

# atrium

atrium is the planned online platform of the
[iSAQB](https://www.isaqb.org), with www.isaqb.org as its front door. It
gives everyone who wants to reach iSAQB online one clear way in to
certification, the training market and the association's work.

This repository holds atrium's requirements and architecture, worked out in
the open. It contains no production code yet.

**Read the specification:** https://isaqb-atrium.netlify.app/demo/

## What atrium covers

An atrium is the open courtyard at the centre of a building, with rooms
around it. The courtyard is iSAQB: the association, its curricula and its
certification. The four rooms are the ways in:

| Room | Access point | For whom |
| --- | --- | --- |
| 1 | Public website | Interested parties, members, companies |
| 2 | Provider app | Training providers, with login and review |
| 3 | Contact and newsletter | Questions and news |
| 4 | Data repository and feeds | Machines: dates, providers, modules as JSON and ICS |

The [vision](sys42/spec/wiki/goals/GOAL-001-atrium-vision.md) and the
[goals](sys42/spec/wiki/goals/) say what atrium must achieve; the
[brand guide](sys42/custom/about/README.md) explains name and mark.

## What is in this repository

| Folder | Content |
| --- | --- |
| [`sys42/spec/wiki/`](sys42/spec/wiki/) | The specification: goals, stakeholders, domain terms, requirements, constraints, decisions, open issues and more, as interlinked Markdown pages |
| [`sys42/spec/index.md`](sys42/spec/index.md) | The index of all wiki pages |
| [`sys42/spec/raw/`](sys42/spec/raw/) | Sources the specification is built from: notes, interviews, research. Captured ones move to `raw/captured/` |
| [`atrium-sandbox/`](atrium-sandbox/) | Material the team still has to discuss before it becomes a source, such as emails and chat messages |
| [`sys42/custom/`](sys42/custom/) | atrium's own conventions, brand and About page |

Changes that matter to readers are in [`CHANGELOG.md`](CHANGELOG.md); the
day-to-day work is in the git history.

## How input reaches the specification

1. **GitHub issues.** Anyone can propose an idea or ask a question in the
   [atrium issues](https://github.com/isaqb-org/atrium/issues). The product
   owners review, label and prioritise them. An accepted issue is captured
   into the wiki as a source, and the pages it creates link back to it.
   Open questions from the wiki are mirrored as issues, so they can be
   discussed there. See [`CONTRIBUTING.md`](CONTRIBUTING.md).
2. **The sandbox.** Emails, chat messages and other loose material go to
   [`atrium-sandbox/`](atrium-sandbox/) first. The team discusses them, and
   whatever should shape atrium is moved to `sys42/spec/raw/` by hand. This
   repository is public: read the
   [sandbox rules](atrium-sandbox/README.md) before you add anything.
3. **Sources.** Interview notes, workshop results, research and the like go
   straight to `sys42/spec/raw/`. An AI agent captures them into wiki pages,
   which a human reviews.

## Working with the specification

- **Read it** on the [public site](https://isaqb-atrium.netlify.app/demo/),
  which every push to `main` rebuilds, or locally with
  `./sys42/dashboard.sh` (needs Docker) at `http://localhost:8080`.
- **Navigate it** in [Obsidian](https://obsidian.md): open the folder
  `sys42/` as a vault. Obsidian is optional; the pages are plain Markdown.
- **Change it** with an AI agent (Claude Code, Codex, OpenCode, Copilot)
  started in the repository root. It finds its instructions through
  `AGENTS.md`.

## Systems42

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="sys42/method/brand/mark-dark.svg">
  <img src="sys42/method/brand/mark-light.svg" alt="Systems42 logo" width="72" align="right">
</picture>

atrium's specification is a [Systems42](https://github.com/systems42-org/systems42)
wiki: an AI agent turns raw sources into a typed, interlinked requirements
wiki, and humans review it. The method lives in `sys42/method/`; start with
its [getting-started guide](sys42/method/docs/GETTING-STARTED.md), and see
[`CONTRIBUTING.md`](CONTRIBUTING.md#updating-the-method) for how atrium takes
over a newer version.
