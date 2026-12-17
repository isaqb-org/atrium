# atrium conventions

atrium's own rules for agents. They add to the schema,
`sys42/method/AGENTS.md`, and a method sync never overwrites them. Where one
contradicts the schema, it says so and names the decision record behind it.

- **Everything is English**: titles, headings, body text, IDs, filenames,
  wikilink targets, frontmatter keys and values. The one exception is
  `translations:`, which holds a page's title in other languages, mostly
  German (`translations: {de: Trainingsanbieter}`). Write plain, human
  English: no machine jargon, no marketing words. You may converse in any
  language the human prefers.
- **The public static site shows every page.** This contradicts the rule in
  `sys42/method/AGENTS.md` that anything reading `main` must filter on
  `status`. The demo site at https://isaqb-atrium.netlify.app/demo/ publishes
  every page with its status visible
  ([DR-001](../spec/wiki/decisions/DR-001-publish-the-whole-wiki-as-a-public-static-site.md)).
- **GitHub issues are an input channel.** An issue on
  [isaqb-org/atrium](https://github.com/isaqb-org/atrium/issues) is captured
  like any other source: the raw file names the issue with its full URL,
  and every page created from it links to the issue. A wiki Issue that the
  team should discuss in public is mirrored as a GitHub issue labelled
  `question`; its **Context / evidence** ends with
  `GitHub: [isaqb-org/atrium issue](<full URL>)`. When the wiki Issue is
  resolved, note the decision on the GitHub issue before it is closed.
- **`atrium-sandbox/` is not an inbox.** It holds material the team still
  has to discuss, such as emails and chat messages. Never capture from it,
  and never move a file from it to `sys42/spec/raw/` yourself: a human does
  that. Its rules are in `atrium-sandbox/README.md`.
- **Cite only what cannot move.** A wiki page cites a source record
  (`SRC-NNN`), another wiki page, or a full URL, such as a GitHub issue.
  Never a file in the inbox (`sys42/spec/raw/` top level) or in
  `atrium-sandbox/`, neither as a wikilink nor as a path: those files get
  moved, renamed and deleted. If uncaptured material matters to a page,
  capture it first, or link a GitHub permalink pinned to a commit
  (`https://github.com/isaqb-org/atrium/blob/<full commit SHA>/<path>`),
  which keeps working after the file moves.
- **Search before a file leaves the inbox.** Before you move, rename or
  delete a file in `sys42/spec/raw/` or `atrium-sandbox/`, search the wiki
  for its name (`grep -rn '<file name without .md>' sys42/spec/wiki`) and
  repoint every hit in the same commit.
