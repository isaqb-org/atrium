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

**Read the specification:** https://isaqb-atrium.netlify.app/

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
[atrium brand guide](sys42/custom/about/README.md) explains atrium's own name and
mark. The [iSAQB brand guide](isaqb-brand-guide/) sets the look of the new isaqb.org.

## What is in this repository

| Folder | Content |
| --- | --- |
| [`sys42/spec/wiki/`](sys42/spec/wiki/) | The specification: goals, stakeholders, domain terms, requirements, constraints, decisions, open issues and more, as interlinked Markdown pages |
| [`sys42/spec/index.md`](sys42/spec/index.md) | The index of all wiki pages |
| [`sys42/spec/inbox/`](sys42/spec/inbox/) | Sources that wait to be captured: notes, interviews, research |
| [`sys42/spec/archive/`](sys42/spec/archive/) | Captured sources: the originals in `captured/`, their source records in `sources/` |
| [`isaqb-brand-guide/`](isaqb-brand-guide/) | The iSAQB brand and web design guide, version 1.2: its source, the built guide and the tokens the site imports. It moves to the site repository ([DR-009](sys42/spec/wiki/decisions/DR-009-keep-the-brand-guide-s-master-in-the-site-repository.md)) |
| [`site-guides/`](site-guides/) | Copies of how-to guides of the isaqb.org site, such as working with Astro |
| [`atrium-sandbox/`](atrium-sandbox/) | Material the team still has to discuss before it becomes a source, such as emails and chat messages |
| [`sys42/custom/`](sys42/custom/) | atrium's own conventions, brand and About page |

## Copies between atrium and the site repository

Each document has one master, and the other repository holds a copy that nobody edits.
Both copies are made with `cp`, with the two repositories checked out side by side, and
committed in the repository that receives them:

| Document | Master | Copy | Copy it with |
| --- | --- | --- | --- |
| iSAQB brand guide and its tokens | atrium, `isaqb-brand-guide/` | site, `docs/brand-guide/` and `src/styles/isaqb-brand-tokens.css` | `make brand-guide` in the site repository |
| Working with Astro | site, `docs/working-with-astro.md` | atrium, `site-guides/` | `make site-guides` here |

The master is where the document changes. The brand guide's master therefore moves to the
site repository, next to the layout that follows it ([DR-009](sys42/spec/wiki/decisions/DR-009-keep-the-brand-guide-s-master-in-the-site-repository.md)).
Until that move is done, the table above applies.

Changes that matter to readers are in [`CHANGELOG.md`](CHANGELOG.md); the
day-to-day work is in the git history.

## Search aliases

An alias is another word for a page of isaqb.org, in English or German: "Schulungsfirma" finds the
training providers, and the result says "auch: Schulungsfirma".

**Where the words are.** In the site repository, next to the thing they name. atrium holds no second list.

| Aliases of | Stand in |
| --- | --- |
| a part of the site, such as the training providers | `content/vocabulary.yml` |
| an Advanced Level module | `content/modules.yml` |
| a FAQ answer or any other page | the field `aliases` at the top of its file, one file per language |

**Add or change a word.** Edit it in its file, by pull request in the site repository:

```yaml
training-providers:
  en: Training providers
  de: Trainingsanbieter
  aliases:
    en: [training company, course provider]
    de: [Schulungsfirma, Kursanbieter]
  related:
    en: [trainer]
    de: [Trainer]
```

**What makes a good alias**

- A visitor who types the word is happy with this page.
- It leads to exactly one page. If a second one fits too, it can carry the word as `related`.
- `related` is for words that belong to a page but mean something else. A trainer conducts a training, a
  training provider offers it. Related words work only in `content/vocabulary.yml`.
- No variants with upper case, hyphen, space or umlaut: the search treats them as equal. No typos.
- It never favours a training provider.

**How the search uses them**

- Every alias works on both the English and the German site. The page opens in the visitor's language.
- A title that begins with the query comes first, then an exact alias, then a title that contains the query
  elsewhere. Related words come last.
- The beginning of an alias is enough, from the third letter. An alias of up to three letters, such as "Uni",
  counts only as a whole.
- Not built yet: the search does not tolerate typos, neither in titles nor in aliases.

**What is checked.** The build stops if an alias leads to two pages, repeats the name of its page or stands
there twice. `tests/search-aliases.test.mjs` in the site repository holds typical queries and the page each must find.

**Review.** People review the words, because searches are never recorded. The list is in
[issue 120](https://github.com/isaqb-org/atrium/issues/120). Who does it and how often is still open.

**Rules.** [What an alias is](sys42/spec/wiki/domain-terms/DT-054-search-alias.md),
[how the search uses it](sys42/spec/wiki/functional-requirements/FR-006-find-a-page-by-an-alias.md),
[the order of results](sys42/spec/wiki/functional-requirements/FR-004-rank-and-group-results.md) and
[how it is checked and reviewed](sys42/spec/wiki/functional-requirements/FR-067-keep-the-search-aliases-correct.md).

## How input reaches the specification

1. **GitHub issues.** Anyone can propose an idea or ask a question in the
   [atrium issues](https://github.com/isaqb-org/atrium/issues). The product
   owners review, label and prioritise them. An accepted issue is captured
   into the wiki as a source, and the pages it creates link back to it.
   Open questions from the wiki are mirrored as issues, so they can be
   discussed there. See [`CONTRIBUTING.md`](CONTRIBUTING.md).
2. **The sandbox.** Emails, chat messages and other loose material go to
   [`atrium-sandbox/`](atrium-sandbox/) first. The team discusses them, and
   whatever should shape atrium is moved to `sys42/spec/inbox/` by hand. This
   repository is public: read the
   [sandbox rules](atrium-sandbox/README.md) before you add anything.
3. **Sources.** Interview notes, workshop results, research and the like go
   straight to `sys42/spec/inbox/`. An AI agent captures them into wiki pages,
   which a human reviews.

## Working with the specification

- **Read it** on the [public site](https://isaqb-atrium.netlify.app/),
  which every push to `main` rebuilds, or locally with
  `make dashboard` at `http://localhost:8080`. It needs Docker or
  Podman, and finds the one that runs. `make` lists the other commands.
- **Navigate it** in [Obsidian](https://obsidian.md): open the folder
  `sys42/` as a vault. Obsidian is optional; the pages are plain Markdown.
- **Change it** with an AI agent (Claude Code, Codex, OpenCode, Copilot)
  started in the repository root. It finds its instructions through
  `AGENTS.md`.

## Taking over updates from Systems42

atrium runs on two things from Systems42 that are released separately:

- the **dashboard**, which shows the wiki, locally and on the public site. Its
  release is `dashboard_version:` in [`sys42/sys42.yaml`](sys42/sys42.yaml).
- the **method** in `sys42/method/`, including the metamodel. Its version is in
  [`sys42/method/metamodel/metamodel-version.md`](sys42/method/metamodel/metamodel-version.md).

### A new dashboard release

1. Run `./sys42/dashboard.sh update`. It writes the newest release into
   `sys42/sys42.yaml`.
2. Run `./sys42/dashboard.sh down`, then `./sys42/dashboard.sh`, and read the
   footer: it names the release, and warns on every page when that release
   does not support atrium's metamodel version.
3. Commit `sys42/sys42.yaml` as `Dashboard <version>` and push. The push to
   `main` rebuilds the [public site](https://isaqb-atrium.netlify.app/)
   with that release, in about three minutes. Its footer then names the new
   release. Reload the page if it still shows the old one.

### A new method or metamodel version

1. Commit open changes in atrium and switch to a branch `method/<what>`.
2. In a checkout of
   [systems42-org/systems42](https://github.com/systems42-org/systems42), run
   `sys42/method/scripts/new-project.sh sync <path to atrium>`.
3. If the sync raised the metamodel version, set `dashboard_version:` in
   `sys42/sys42.yaml` to a dashboard release that supports it (step 1 above
   finds the newest), and run the sync again. That run fetches the matching
   launcher, `sys42/dashboard.sh`.
4. Start `./sys42/dashboard.sh` and check that the footer shows no version
   warning.
5. Commit as `Sync: method from Systems42 <commit>`, add a `CHANGELOG.md`
   entry, and open a pull request. Its build fails when a page carries a
   version warning.

[`CONTRIBUTING.md`](CONTRIBUTING.md#updating-the-method) has the details and
the files the sync replaces, which atrium never edits by hand.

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
