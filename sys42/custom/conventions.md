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
