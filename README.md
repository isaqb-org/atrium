<p align="center">
  <img alt="atrium" src="sys42/custom/about/svg/atrium-lockup-grey.svg" width="420">
</p>

<p align="center"><em>The iSAQB online platform</em></p>

# atrium: requirements wiki

You bring the raw material; the AI agent files it.

## The pattern

This wiki follows the Karpathy three-layer LLM-wiki pattern, and everything it
adds to this repository sits in one folder, `sys42/`. `sys42/spec/raw/` holds
your immutable sources (interview notes, transcripts, specs), which you drop
in and never edit. `sys42/spec/wiki/` holds the structured, interlinked
requirements knowledge (domain terms, stakeholders, use cases, stories, and
more) that the AI agent reads sources into and keeps current. The method in
`sys42/method/` (the schema `AGENTS.md`, templates, anchors, metamodel)
defines the content types and conventions both layers share. It comes from
[Systems42](https://github.com/systems42-org/systems42). atrium's own
additions to it are in `sys42/custom/`.

"Obsidian is the IDE; the LLM is the programmer; the wiki is the codebase"
([Karpathy, *LLM Wiki*](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)). The agent writes the wiki; you read, navigate
and graph it in Obsidian. Obsidian is recommended, not required: the wiki stays
plain Markdown, and `./sys42/dashboard.sh` shows it to readers without Obsidian.

## Quick start

1. Run `./sys42/dashboard.sh` to start the live dashboard (Docker) at
   `http://localhost:8080`. It runs the release that `dashboard_version:` in
   `sys42/sys42.yaml` names. `./sys42/dashboard.sh update` names the newest.
2. Open the `sys42/` folder in Obsidian (**Open folder as vault**) to navigate
   and graph-view the wiki directly.
3. Point your agentic harness at the repository root. It reads `AGENTS.md`,
   whose Systems42 block leads to `sys42/method/AGENTS.md`, and finds the
   bundled skills in `.agents/skills/` (OpenCode, Codex, Copilot). Claude Code
   reads them through `CLAUDE.md` and the links in `.claude/skills/`.

## Updating the method

The method comes from
[systems42-org/systems42](https://github.com/systems42-org/systems42). To take
over a newer version:

1. In a checkout of systems42-org/systems42, run
   `sys42/method/scripts/new-project.sh sync <atrium>`, on a branch
   `method/<what>` of atrium. The sync needs `python3` with PyYAML, and `curl`.
2. If the sync raised the version in
   `sys42/method/metamodel/metamodel-version.md`, set `dashboard_version:` in
   `sys42/sys42.yaml` to a release that supports it, in the same pull request.
   The site workflow builds with the release atrium names, so the build job of
   the pull request shows a mismatch before the merge.
3. Commit as `Sync: method from Systems42 <commit>`, add a `CHANGELOG.md`
   entry, and open a pull request.

Three rules keep this a single step:

- Never edit `sys42/method/`, the `sys42-` skills, `sys42/dashboard.sh` or
  `CLAUDE.md` in atrium. The sync replaces them and deletes extra files in
  `sys42/method/`.
- atrium's own files live in `sys42/custom/` (rules, brand, About page,
  stereotypes, templates), `sys42/sys42.yaml`, `sys42/spec/`, the root
  `README.md` and `CHANGELOG.md`, and the root `AGENTS.md` outside its
  Systems42 block.
- A change to the method that atrium needs goes to systems42-org/systems42
  first and comes back with a sync.

What changed recently: [`CHANGELOG.md`](CHANGELOG.md).

For a full walkthrough, see
[`sys42/method/docs/GETTING-STARTED.md`](sys42/method/docs/GETTING-STARTED.md).
