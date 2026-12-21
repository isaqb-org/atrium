# Contributing to atrium

atrium's requirements are worked out in the open, and input from everyone
who deals with iSAQB online is welcome: trainees, trainers, members,
training providers, academic partners, and the people behind them.

## Propose an idea or ask a question

Open an [issue](https://github.com/isaqb-org/atrium/issues/new/choose):

- **feature request** for a new feature or a change to the website, the
  provider app, contact and newsletter, or the data feeds.
- **question** for anything the
  [specification](https://isaqb-atrium.netlify.app/demo/) does not answer,
  or answers unclearly.

This repository is public. Do not post email addresses, phone numbers or
other personal data, and nothing confidential.

## What happens to an issue

1. The atrium product owners review it, label it and prioritise it.
2. An issue that should shape atrium is captured into the wiki: it becomes a
   source in `sys42/spec/inbox/`, and the requirements, decisions or open
   issues it leads to link back to the GitHub issue.
3. Questions that come up while the wiki is written are mirrored the other
   way: the wiki Issue (`ISS-NNN`) is opened as a GitHub issue labelled
   `question`, and the two link to each other. The answer is decided in the
   wiki and noted on the GitHub issue, which is then closed.

## Team members

Material that needs a team discussion first, such as emails and chat
messages, goes to [`atrium-sandbox/`](atrium-sandbox/). Read its
[rules](atrium-sandbox/README.md): it is public too.

Work on a branch and open a pull request against `main`. Pushes to `main`
rebuild the [public site](https://isaqb-atrium.netlify.app/demo/); a pull
request only builds it, so a broken page shows up before the merge. Names in
this repository are written as FirstnameL (for example GernotS), without
email addresses.

## Updating the method

The method in `sys42/method/` comes from
[systems42-org/systems42](https://github.com/systems42-org/systems42). To take
over a newer version:

1. Commit open changes in atrium and switch to a branch `method/<what>`. The
   sync stops when it would overwrite an uncommitted file.
2. In a checkout of systems42-org/systems42, run
   `sys42/method/scripts/new-project.sh sync <atrium>`. The sync needs
   `python3` with PyYAML, and `rsync`. With `curl` it also fetches the
   launcher of the dashboard release that atrium names.
3. If the sync raised the version in
   `sys42/method/metamodel/metamodel-version.md`, set `dashboard_version:` in
   `sys42/sys42.yaml` to a release that supports it, and run the sync again.
   The second run fetches that release's launcher, `sys42/dashboard.sh`.
4. Start `./sys42/dashboard.sh` and read the footer. A release that does not
   support the wiki's metamodel version says so there, on every page.
5. Commit as `Sync: method from Systems42 <commit>`, add a `CHANGELOG.md`
   entry, and open a pull request. Its build job builds the public site with
   the release atrium names, and does not deploy. It fails when a built page
   carries that notice.

Three rules keep this simple:

- Never edit what the sync replaces: `sys42/method/`, the `sys42-` skills and
  their links in `.claude/skills/`, `sys42/dashboard.sh`, `CLAUDE.md`, the
  `README.md` in `sys42/custom/stereotypes/` and in `sys42/custom/templates/`,
  and the Obsidian settings that Systems42 ships in `sys42/.obsidian/`. The
  sync also deletes extra files in `sys42/method/`.
- atrium's own files live in `sys42/custom/` (rules, brand, About page,
  stereotypes, templates), `sys42/sys42.yaml`, `sys42/spec/`,
  `atrium-sandbox/`, the root `README.md`, `CONTRIBUTING.md` and
  `CHANGELOG.md`, and the root `AGENTS.md` outside its Systems42 block.
- A change to the method that atrium needs goes to systems42-org/systems42
  first and comes back with a sync.
